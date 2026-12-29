import type { PhotoLayout, PhotoSize } from '../entity-body/entity-body';

/** 资料页视图由 painted 报告；异步墙未落 DOM 时也能正确选择大小图控件。 */
export interface PhotoSurfaceState {
  entityWall: boolean;
  entityCurrent: boolean;
  indexVisible: boolean;
}

export function photoViewActive(state: PhotoSurfaceState): boolean {
  return state.entityWall && state.entityCurrent && state.indexVisible;
}

export interface PhotoWallPreferences { size: PhotoSize; layout: PhotoLayout }
export interface PhotoSurfacePorts {
  preferences(): PhotoWallPreferences;
  pushEntity(patch: { photoSize: PhotoSize; photoLayout: PhotoLayout }): void;
  syncDensity(): void;
  storeSize(size: string): void;
}

export function createPhotoSurfaceController(ports: PhotoSurfacePorts) {
  const sync = () => {
    const prefs = ports.preferences();
    ports.pushEntity({ photoSize: prefs.size, photoLayout: prefs.layout });
    ports.syncDensity();
  };
  return { sync, setSize(size: string) { ports.storeSize(size); sync() } };
}
