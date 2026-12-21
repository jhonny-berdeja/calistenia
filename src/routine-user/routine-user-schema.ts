import { z } from 'zod';

export const routineUserSchema = z.object({
  student_id: z.number().int().min(1, 'Select a student'),
  routine_id: z.number().int().min(1, 'Select a routine'),
});

export type RoutineUserValues = z.infer<typeof routineUserSchema>;
