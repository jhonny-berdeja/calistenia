import { z } from 'zod';

export const routineSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
});

export type RoutineValues = z.infer<typeof routineSchema>;
