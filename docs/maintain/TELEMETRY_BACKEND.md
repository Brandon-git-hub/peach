# 遥测与反馈后台

这份文档写给维护 Peach 接收端的维护者：Sentry 项目怎么配置、怎么查询。客户端发送什么、怎么筛选见[诊断实现](../dev/DIAGNOSTICS_INTERNALS.md)；用户看到的开关见[诊断与数据分享](../guide/DIAGNOSTICS.md)。项目术语见[术语表](../dev/GLOSSARY.md)。

| 通道 | 接收端 | 配置 |
| --- | --- | --- |
| 版本统计与错误诊断 | Sentry 错误项目 | `PEACH_SENTRY_DSN` |
| 浏览器 source maps 上传 | Sentry 错误项目 | `SENTRY_AUTH_TOKEN`、`SENTRY_ORG`、`SENTRY_PROJECT` |

## 配置接收端

客户端从下列位置读取接收配置，进程环境变量优先：

| 运行方式 | 来源 |
| --- | --- |
| 源码运行 | 环境变量 `PEACH_SENTRY_DSN`，或检出根目录的 `sentry.json` |
| Windows、macOS 安装包 | 构建时 `scripts/write_reporting_config.py` 从同名环境变量写入包根 `sentry.json` |
| Docker 镜像 | 同一脚本从同名构建参数写入 wheel 的 `peach/_resources/sentry.json`；容器运行时设置的同名环境变量优先 |

- DSN 只接受 Sentry 的公开 HTTPS DSN（含 US、DE 区域），不需要 API token。没有 DSN 时客户端不创建 SDK，设置页显示上传服务未配置。

### 发行构建

GitHub 发行工作流 `.github/workflows/release.yml` 在顶层 `env` 从仓库变量 `vars.PEACH_SENTRY_DSN` 读取，Windows、macOS 构建和 Docker 构建参数都用它。

`write_reporting_config.py --require` 在变量缺失或格式不合法时让构建失败。`release.yml` 的 Windows、macOS 与 Docker 作业都打开这项检查（`build_windows.ps1` 的 `-RequireReporting`、`build_macos_standalone.py` 的 `--require-reporting`、Docker 的 `PEACH_REQUIRE_REPORTING`），DSN 有问题时发行构建失败。本地构建不打开时写入空值，安装包照常产出、装好后不上报。

## 上传浏览器 source maps

1. 在项目根运行 `npm --prefix frontend run build`，生成本次构建的 JavaScript、source maps 与 Debug ID（位于 `build/sentry/browser/`）。
2. 设置 `SENTRY_AUTH_TOKEN`、`SENTRY_ORG` 和 `SENTRY_PROJECT` 后运行 `npm --prefix frontend run sentry:upload`。只有显式配置这三项才会上传。

- 上传前脚本核对私有 JS 与分发 JS 逐字节一致、map 与 Debug ID 对应。映射包含应用及依赖的构建源码，不包含运行日志、馆藏或本机绝对路径。
- `release.yml` 的 Windows 与 macOS 作业在各自构建后执行同一上传入口：`SENTRY_AUTH_TOKEN` 取自仓库 secret，`SENTRY_ORG`、`SENTRY_PROJECT` 取自仓库变量；任一缺失时跳过上传。
- 构建成功不等于线上符号化成功。映射是否可用，以接收端收到的新事件能否定位到源码为准。

## 在 Sentry 查询

| 要看什么 | 查询 |
| --- | --- |
| 故障 | `level:error purpose:technical-diagnostics`；只看生产再加 `environment:production` |
| 版本统计 | 在日志中查询 `purpose:version-statistics`；各版本占比也显示在 Releases 页 |
| 故障次数 | 在日志中查询正文 `Peach diagnostic count`，按 `diagnostic_key`、`occurrence_day` 或 `sentry.release` 分组，对 `occurrence_count` 求和；查询与仪表盘里写作 `sum(tags[occurrence_count,number])` |

- 定位事件用于查看异常链与代码位置；频率统计对同一版本的计数日志求和，不按事件条数。
- 早于 [ADR-0132](../adr/0132-diagnostics-counts-via-logs-and-sessions.md) 的客户端以 info 事件 `Peach started` 报版本统计，故障视图与告警条件要排除这类事件。没有 `purpose` 标签的事件单独审阅，不按缺失字段推断来源。
- 版本统计以已联系实例与实例日作分母。服务主机环境与浏览器客户端类别分别解释。
- HTTP 2xx 只表示接收端响应，不证明事件已留存。

接收端设置：

- 错误项目配置数据清理规则 `[Remove] [Anything] from [$user.geo]`，去掉事件的地理信息。
- 客户端不清除已有事件，也不控制邮件；邮件摘要与即时通知在接收端分别设置。
- 错误事件占组织的事件额度，版本统计与计数日志按日志字节计量。账号套餐和总量以 [Sentry 订阅页](https://sentry.io/settings/)为准。
