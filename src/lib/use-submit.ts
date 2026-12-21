import { useState } from 'react';

import { ApiError } from './api';

export function useSubmit<TValues, TResult>(
  action: (values: TValues) => Promise<TResult>,
  successMessage: string,
) {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function submit(values: TValues): Promise<boolean> {
    setError(null);
    setSuccess(null);
    try {
      await action(values);
      setSuccess(successMessage);
      return true;
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong');
      return false;
    }
  }

  return { submit, error, success };
}
