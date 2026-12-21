import { useState } from 'react';

import { ApiError } from '@/lib/api';

import type { CreateUserValues } from './create-user-schema';
import { createUser, type CreatedUser } from './create-user-service';

export function useCreateUser() {
  const [error, setError] = useState<string | null>(null);

  async function submit(values: CreateUserValues): Promise<CreatedUser | null> {
    setError(null);
    try {
      return await createUser(values);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong');
      return null;
    }
  }

  return { submit, error };
}
