import { apiPost } from '@/lib/api';

import type { LoginValues } from './login-schema';

export type LoginResult = {
  token: string;
  user: {
    id: number;
    name: string;
    last_name: string;
    email: string;
    phone: string;
    roles: string[];
  };
};

export function login(values: LoginValues): Promise<LoginResult> {
  return apiPost<LoginValues, LoginResult>('/auth/login', values);
}
