import Cookies from 'js-cookie';
import { useUI } from '../store/ui';

type Options = {
  method?: string;
  body?: any;
  headers?: Record<string, string>;
  retries?: number;
};
const base = import.meta.env.VITE_API_BASE;

export async function api(path: string, opts: Options = {}) {
  const token = Cookies.get('authToken');
  const { showToast } = useUI.getState();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(opts.headers ?? {}),
  };
  const url = `${base}${path}`;
  const retries = opts.retries ?? 0;
  let attempt = 0,
    lastErr: any;
  while (attempt <= retries) {
    try {
      const res = await fetch(url, {
        method: opts.method ?? 'GET',
        headers,
        body: opts.body ? JSON.stringify(opts.body) : undefined,
        credentials: 'include',
      });

      if (!res.ok) {
        const parsedRes = JSON.parse(await res.text());
        showToast({ title: parsedRes.message, kind: 'error' });
        throw new Error(parsedRes);
      }

      if (res.status === 204) return null;
      return await res.json();
    } catch (e) {
      lastErr = e;
      attempt++;
      if (attempt > retries) throw e;
      await new Promise((r) => setTimeout(r, 300 * attempt));
    }
  }
  throw lastErr;
}
