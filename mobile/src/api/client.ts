import { Platform } from 'react-native';

const BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? Platform.select({ android: 'http://10.0.2.2:3000', default: 'http://localhost:3000' });

let authToken: string | null = null;

/** Set by the auth store so this module never imports the store (no import cycle). */
export const authBridge = {
  setToken(token: string | null) {
    authToken = token;
  },
  onUnauthorized: () => {},
};

export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

export async function api<T>(path: string, options: { method?: 'GET' | 'POST'; body?: unknown } = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method: options.method ?? 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    throw new ApiError('Cannot reach the server. Check your connection and the API address.', 0);
  }

  if (!res.ok) {
    const data = await res.json().catch(() => null);
    const raw = data?.message;
    const message = Array.isArray(raw) ? raw.join('\n') : raw ?? 'Something went wrong';
    if (res.status === 401 && authToken) authBridge.onUnauthorized();
    throw new ApiError(message, res.status);
  }
  return res.json() as Promise<T>;
}
