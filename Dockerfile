# syntax=docker/dockerfile:1
FROM ghcr.io/astral-sh/uv:0.13.10 AS uv
FROM python:3.15.2-slim-trixie AS build
COPY --from=uv /uv /usr/local/bin/uv
WORKDIR /app
ENV UV_PYTHON_DOWNLOADS=never UV_LINK_MODE=copy
RUN apt-get update && apt-get install -y --no-install-recommends build-essential git \
    && rm -rf /var/lib/apt/lists/*
COPY pyproject.toml uv.lock README.md LICENSE setup.py MANIFEST.in ./
COPY src ./src
COPY migrations ./migrations
COPY web ./web
COPY resources ./resources
COPY tools/amane-bridge ./tools/amane-bridge
# build_amane_runtime.py 的说明与报错由 scripts/locales 渲染（ADR-0159 第三条），构建阶段要带上。
COPY scripts/locales ./scripts/locales
COPY scripts/build_amane_runtime.py scripts/amane_bridge.spec ./scripts/
# vision 带上 OpenCV：镜像里随附的人脸模型要靠它才能检出与比对。
RUN uv sync --locked --no-dev --no-editable --extra vision
RUN .venv/bin/python -X utf8 scripts/build_amane_runtime.py --kind python \
    --destination /app/amane-runtime --work /app/build/amane-runtime

FROM python:3.15.2-slim-trixie
# amane 独立环境在构建阶段准备，空数据卷可直接调用。
# Intel iHD 驱动 Debian 只出 amd64 包；arm64 镜像只带 Mesa VAAPI。
RUN intel=""; if [ "$(dpkg --print-architecture)" = amd64 ]; then intel="intel-media-va-driver=25.2.3+dfsg1-1"; fi     && apt-get update && apt-get install -y --no-install-recommends ffmpeg openssl ca-certificates mesa-va-drivers vainfo $intel \
    && rm -rf /var/lib/apt/lists/* \
    && groupadd --gid 1000 peach && useradd --uid 1000 --gid 1000 --create-home peach \
    && mkdir /data && chown peach:peach /data
# 人脸模型与许可证随镜像分发，地址与哈希同 scripts/fetch_face_models.py，运行时经 PEACH_FACE_MODELS 读取。
ADD --chmod=a+rX --checksum=sha256:8f2383e4dd3cfbb4553ea8718107fc0423210dc964f9f4280604804ed2552fa4 \
    https://media.githubusercontent.com/media/opencv/opencv_zoo/48b10fa505aeb51fbd127fc60a5c660040e823b7/models/face_detection_yunet/face_detection_yunet_2023mar.onnx \
    /app/tools/face-models/face_detection_yunet_2023mar.onnx
ADD --chmod=a+rX --checksum=sha256:0ba9fbfa01b5270c96627c4ef784da859931e02f04419c829e83484087c34e79 \
    https://media.githubusercontent.com/media/opencv/opencv_zoo/48b10fa505aeb51fbd127fc60a5c660040e823b7/models/face_recognition_sface/face_recognition_sface_2021dec.onnx \
    /app/tools/face-models/face_recognition_sface_2021dec.onnx
ADD --chmod=a+rX --checksum=sha256:c83b8120c50ccbd4c4f96edf53141bdd566ebb8f8e9227e415326aa1b1aba958 \
    https://raw.githubusercontent.com/opencv/opencv_zoo/48b10fa505aeb51fbd127fc60a5c660040e823b7/models/face_detection_yunet/LICENSE \
    /app/tools/face-models/LICENSE-yunet.txt
ADD --chmod=a+rX --checksum=sha256:cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30 \
    https://raw.githubusercontent.com/opencv/opencv_zoo/48b10fa505aeb51fbd127fc60a5c660040e823b7/models/face_recognition_sface/LICENSE \
    /app/tools/face-models/LICENSE-sface.txt
# 封面取景的文字检测、书脊番号识别与身体部位检测模型同目录分发（`peach.avatar_watermark`、`spine_label`、`body_parts`）。
ADD --chmod=a+rX --checksum=sha256:03f550c6b406fda8bf54bd8327815f6c7e2edd98cea02348c93d879254366587 \
    https://media.githubusercontent.com/media/opencv/opencv_zoo/48b10fa505aeb51fbd127fc60a5c660040e823b7/models/text_detection_ppocr/text_detection_en_ppocrv3_2023may.onnx \
    /app/tools/face-models/text_detection_en_ppocrv3_2023may.onnx
ADD --chmod=a+rX --checksum=sha256:a84b1f6e11a65c2d733cb0cc1f014aae3f99051e3f11447dc282faa678eee544 \
    https://media.githubusercontent.com/media/opencv/opencv_zoo/48b10fa505aeb51fbd127fc60a5c660040e823b7/models/text_recognition_crnn/text_recognition_CRNN_EN_2021sep.onnx \
    /app/tools/face-models/text_recognition_CRNN_EN_2021sep.onnx
ADD --chmod=a+rX --checksum=sha256:609aaac97719da6b71cd3ffd08b5de08b75f582e5c50a196fab522b6d5087714 \
    https://raw.githubusercontent.com/opencv/opencv_zoo/48b10fa505aeb51fbd127fc60a5c660040e823b7/models/text_detection_ppocr/LICENSE \
    /app/tools/face-models/LICENSE-ppocr.txt
ADD --chmod=a+rX --checksum=sha256:cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30 \
    https://raw.githubusercontent.com/opencv/opencv_zoo/48b10fa505aeb51fbd127fc60a5c660040e823b7/models/text_recognition_crnn/LICENSE \
    /app/tools/face-models/LICENSE-crnn.txt
ADD --checksum=sha256:5937dbd84e5d8e5de038f08ffea5a1bb50a08475776bf2b4795914ce0eaf0331 \
    https://files.pythonhosted.org/packages/1c/ee/1aa02d44ba958cc77e16ff1e41a0aac5e721037db7bf62b9c9d124917f87/nudenet-3.4.2-py3-none-any.whl \
    /tmp/nudenet-3.4.2-py3-none-any.whl
COPY --from=build /app/.venv /app/.venv
# NudeNet 的模型在 wheel 里：整包哈希已在 ADD 时核过，解出模型与许可证后删掉 wheel。
RUN /app/.venv/bin/python -c "import zipfile; z = zipfile.ZipFile('/tmp/nudenet-3.4.2-py3-none-any.whl'); \
open('/app/tools/face-models/320n.onnx', 'wb').write(z.read('nudenet/320n.onnx')); \
open('/app/tools/face-models/LICENSE-nudenet.txt', 'wb').write(z.read('nudenet-3.4.2.dist-info/LICENSE'))" \
    && chmod a+r /app/tools/face-models/320n.onnx /app/tools/face-models/LICENSE-nudenet.txt \
    && rm /tmp/nudenet-3.4.2-py3-none-any.whl
COPY --from=build /app/amane-runtime /app/amane-runtime
COPY --from=build /app/tools/amane-bridge /app/tools/amane-bridge
RUN /app/amane-runtime/.venv/bin/python -X utf8 /app/tools/amane-bridge/bridge.py --self-check
ENV PATH="/app/.venv/bin:$PATH" PEACH_DATA_ROOT=/data HOME=/data PYTHONUNBUFFERED=1 \
    PYTHONIOENCODING=utf-8 PYTHONUTF8=1 PEACH_FACE_MODELS=/app/tools/face-models \
    PEACH_AMANE_RUNTIME=/app/amane-runtime
# glibc 默认会自行调高归还阈值，缩图编码释放的大块内存留在进程里，常驻内存会一直涨。
# 不限制配置区数量：线程争用会让请求多用约两成 CPU。
ENV MALLOC_MMAP_THRESHOLD_=262144 MALLOC_TRIM_THRESHOLD_=1048576
WORKDIR /data
# 直接以 1000:1000 运行，不修正 /data 的属主；宿主机数据目录须可由这个身份写入。
USER 1000:1000
EXPOSE 8900
VOLUME ["/data"]
HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --retries=3 \
    CMD ["python", "-c", "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8900/healthz?ready=1', timeout=3).read()"]
CMD ["python", "-m", "peach.server"]
