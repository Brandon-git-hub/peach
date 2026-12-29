import { useLibraryTints } from './library-tint';
import { SourceMark } from '../settings/section';
import type { ColumnFilterOption } from './table-column-filter';

/** 媒体库菜单与侧栏共用的选项。 */
export function useLibraryFilterOptions(enabled = true): ReadonlyMap<string, ColumnFilterOption> {
  const libraries = useLibraryTints({ names: enabled });
  return new Map([...libraries.values()].filter(library => library.name).map(library => {
    return [library.id, { id: library.id, label: library.name,
      leading: <SourceMark mark={library.icon} /> }];
  }));
}
