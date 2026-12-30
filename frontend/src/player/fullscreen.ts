/* 全屏入口由 Video.js 处理；这里同步 Peach 状态，并在触屏设备全屏播横版视频时请求横屏。 */
import { t } from '../i18n';
type OrientationLock = ScreenOrientation & { lock?(orientation: 'landscape'): Promise<void> };
type NativeVideo = HTMLVideoElement & { webkitDisplayingFullscreen?: boolean; webkitPresentationMode?: string };

/** 转向失败后等多久再提示：退出全屏的 fullscreenchange 晚于锁定被取消，等它到了再判断还在不在全屏。 */
const NOTICE_DELAY_MS = 500;

// 方向锁属于整个文档。旧播放器的异步回执不能释放新播放器刚取得的锁。
let orientationOwner: symbol | null = null;

export function mobileScreen(): boolean {
  return matchMedia('(pointer: coarse)').matches
    || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

/** 请求横屏，返回释放函数；不支持或被拒时全屏和播放照常，`failed` 拿到浏览器给的原因。沉浸模式全屏也用它（#585）。 */
export function lockLandscape(failed?: (error: unknown) => void): () => void {
  const orientation = screen.orientation as OrientationLock | undefined;
  if (typeof orientation?.lock !== 'function' || typeof orientation.unlock !== 'function') return () => {};
  const owner = Symbol();
  orientationOwner = owner;
  const unlock = () => {
    try { orientation.unlock() } catch { /* 页面隐藏或浏览器拒绝时保留系统方向。 */ }
  };
  void (async () => {
    try {
      await orientation.lock!('landscape');
      // 请求完成前已退出、销毁且没有新的锁持有者时，清理迟到的结果。
      if (orientationOwner === null) unlock();
    } catch (error) {
      if (orientationOwner !== owner) return;
      orientationOwner = null;
      failed?.(error);
    }
  })();
  return () => {
    if (orientationOwner !== owner) return;
    orientationOwner = null;
    unlock();
  };
}

export function mountPlayerFullscreen(
  root: HTMLElement, video: NativeVideo, changed: () => void, signal: AbortSignal,
): () => boolean {
  let active = false, nativeFullscreen = false;
  let releaseOrientation: (() => void) | undefined;
  const isFullscreen = () => {
    if (signal.aborted) return false;
    const element = document.fullscreenElement
      || (document as Document & { webkitFullscreenElement?: Element | null }).webkitFullscreenElement;
    return !!(element && root.contains(element)) || nativeFullscreen
      || !!video.webkitDisplayingFullscreen || video.webkitPresentationMode === 'fullscreen';
  };
  /* 横版视频才转横屏，竖版保持原方向。全屏时还没读到画面尺寸就等 `loadedmetadata` 再判。
     浏览器拒绝时把原因交给 `peach-player-notice`，画面上的提示读得到。退出全屏时 Chrome 先以
     AbortError 取消还没完成的锁定，过一会儿才发 fullscreenchange：取消不算失败，其余失败也等半秒，
     那时仍在全屏才提示。 */
  const orient = () => {
    if (!video.videoWidth || !video.videoHeight) {
      video.addEventListener('loadedmetadata', () => { if (active && !releaseOrientation) orient() }, { once: true, signal });
      return;
    }
    if (video.videoWidth <= video.videoHeight) return;
    releaseOrientation = lockLandscape((error) => {
      if ((error as { name?: string })?.name === 'AbortError') return;
      const reason = (error as { message?: string })?.message || String(error);
      setTimeout(() => {
        if (!active || signal.aborted || !isFullscreen()) return;
        root.dispatchEvent(new CustomEvent('peach-player-notice', { detail: t('catalog:playerGestures.rotateFailed', { reason }) }));
      }, NOTICE_DELAY_MS);
    });
  };
  const sync = () => {
    const next = isFullscreen();
    root.classList.toggle('vjs-fullscreen', next);
    if (next !== active) {
      active = next;
      releaseOrientation?.(); releaseOrientation = undefined;
      if (next && mobileScreen()) orient();
    }
    changed();
  };
  for (const name of ['fullscreenchange', 'webkitfullscreenchange']) {
    document.addEventListener(name, sync, { signal });
  }
  video.addEventListener('webkitpresentationmodechanged', () => {
    nativeFullscreen = video.webkitPresentationMode === 'fullscreen';
    sync();
  }, { signal });
  video.addEventListener('webkitbeginfullscreen', () => { nativeFullscreen = true; sync() }, { signal });
  video.addEventListener('webkitendfullscreen', () => { nativeFullscreen = false; sync() }, { signal });
  signal.addEventListener('abort', () => { releaseOrientation?.(); root.classList.remove('vjs-fullscreen') }, { once: true });
  sync();
  return isFullscreen;
}
