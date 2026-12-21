import { useState } from 'react';

import { ApiError } from '@/lib/api';

import type { LoginValues } from './login-schema';
import { login, type LoginResult } from './login-service';

export function useLogin() {
  const [error, setError] = useState<string | null>(null);

  async function submit(values: LoginValues): Promise<LoginResult | null> {
    setError(null);
    try {
      return await login(values);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong');
      return null;
    }
  }

  return { submit, error };
}
