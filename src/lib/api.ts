import { getToken } from './session';

const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

type ApiEnvelope<T> = {
  message: string;
  data?: T;
};

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<TData>(method: 'GET' | 'POST', path: string, body?: unknown): Promise<TData> {
  if (!BASE_URL) {
    throw new Error('EXPO_PUBLIC_API_URL is not defined');
  }

  const headers: Record<string, string> = {};
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError('Could not reach the server', 0);
  }

  const envelope = (await response.json().catch(() => null)) as ApiEnvelope<TData> | null;

  if (!response.ok || !envelope) {
    throw new ApiError(envelope?.message ?? 'Unexpected error', response.status);
  }

  return envelope.data as TData;
}

export function apiGet<TData>(path: string): Promise<TData> {
  return request<TData>('GET', path);
}

export function apiPost<TBody, TData>(path: string, body: TBody): Promise<TData> {
  return request<TData>('POST', path, body);
}
