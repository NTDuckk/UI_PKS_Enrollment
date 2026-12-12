import type { Credentials, Registration, User } from '../types/auth';

export async function request<T>(path: string, body?: object, signal?: AbortSignal, unauthenticated?: T): Promise<T> {
  const response = await fetch(`/api/auth/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    credentials: 'same-origin',
    body: body ? JSON.stringify(body) : undefined,
    signal,
  }).catch((error: unknown) => {
    if (signal?.aborted) throw error;
    throw new Error('Không kết nối được với máy chủ. Vui lòng thử lại.');
  });

  if (response.status === 204) return undefined as T;
  if (response.status === 401 && unauthenticated !== undefined) return unauthenticated;

  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('Không kết nối được với máy chủ. Vui lòng thử lại.');
  }

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Có lỗi xảy ra. Vui lòng thử lại.');
  return data;
}

export const getSession = (signal: AbortSignal) =>
  request<{ user: User | null }>('me', undefined, signal, { user: null });
export const register = (data: Registration) => request<{ message: string }>('register', data);
export const login = (data: Credentials) => request<{ user: User }>('login', data);
export const logout = () => request<void>('logout', {});
export const verifyEmail = (token: string) => request<void>('verify-email', { token });
export const resendVerificationEmail = (email: string) =>
  request<{ message: string }>('verify-email/resend', { email });
