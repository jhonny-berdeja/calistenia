import { z } from 'zod';

export const routineExerciseSchema = z.object({
  routine_id: z.number().int().min(1, 'Select a routine'),
  exercise_id: z.number().int().min(1, 'Select an exercise'),
});

export type RoutineExerciseValues = z.infer<typeof routineExerciseSchema>;
