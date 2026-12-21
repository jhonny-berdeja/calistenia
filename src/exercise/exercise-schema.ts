import { z } from 'zod';

export const exerciseSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
});

export type ExerciseValues = z.infer<typeof exerciseSchema>;
