import { useResource, useWrite, idPath } from './resource';
import { queryString, type Page, type Paging } from './paging';
import type * as T from './types';

export function useCollectors(params: Paging = {}) {
  return useResource<Page<T.Collector> & { total: number }>(
    ['collectors', params],
    `/collectors${queryString(params)}`,
    true
  );
}
export function useCollector(id: string) {
  return useResource<T.Collector>(
    ['collectors', id],
    `/collectors/${idPath(id)}`,
    true,
    !!id
  );
}
// The server sends at most 200, so a search goes to the server, not the list.
export function useCollectorSelection(q = '') {
  return useResource<T.Collector[]>(
    ['collectors', 'selection', q],
    `/collectors/selection${queryString({ q: q || undefined })}`,
    true
  );
}
export function useCollectorStats(phone: string) {
  return useResource<T.CollectorStats>(
    ['collectors', 'stats', phone],
    `/collectors/stats${queryString({ phone })}`,
    true,
    !!phone.trim()
  );
}
export function useCreateCollector() {
  return useWrite<T.CollectorInput, T.Created>('/collectors', 'POST', [
    ['collectors'],
  ]);
}
export function useUpdateCollector(id: string) {
  return useWrite<T.CollectorInput, T.Ok & { pending?: boolean }>(
    `/collectors/${idPath(id)}`,
    'PATCH',
    [['collectors']]
  );
}
export function useDeleteCollector(id: string) {
  return useWrite<{ confirmation_value: string }, T.Ok>(
    `/collectors/${idPath(id)}`,
    'DELETE',
    [['collectors']]
  );
}
