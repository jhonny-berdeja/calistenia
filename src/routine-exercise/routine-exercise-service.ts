import { apiPost } from '@/lib/api';

import type { RoutineExerciseValues } from './routine-exercise-schema';

export type RoutineExercise = {
  routine_id: number;
  exercise_id: number;
};

export function assignExerciseToRoutine({
  routine_id,
  exercise_id,
}: RoutineExerciseValues): Promise<RoutineExercise> {
  return apiPost<{ exercise_id: number }, RoutineExercise>(
    `/calistenia/teacher/routines/${routine_id}/exercises`,
    { exercise_id },
  );
}
