import { apiPost } from '@/lib/api';

import type { CreateUserValues } from './create-user-schema';

export type CreatedUser = {
  id: number;
  name: string;
  last_name: string;
  email: string;
  phone: string;
  roles: string[];
};

export function createUser(values: CreateUserValues): Promise<CreatedUser> {
  return apiPost<CreateUserValues, CreatedUser>('/auth/users', values);
}
