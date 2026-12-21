import { z } from 'zod';

export const createUserSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  last_name: z.string().trim().min(1, 'Last name is required'),
  email: z.email('Enter a valid email'),
  phone: z.string().trim().min(1, 'Phone is required'),
  password: z.string().min(1, 'Password is required'),
});

export type CreateUserValues = z.infer<typeof createUserSchema>;
