import { apiFetch } from '../../shared/api/client';

export async function fetchLogs(limit = 100) {
  const { data } = await apiFetch(`/logs?limit=${limit}`);
  return data;
}

export async function postLog(entry) {
  const { data } = await apiFetch('/logs', {
    method: 'POST',
    body: JSON.stringify(entry),
  });
  return data;
}
