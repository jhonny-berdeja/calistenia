import { apiGet, apiPost } from '@/lib/api';

import type { ExerciseValues } from './exercise-schema';

export type Exercise = {
  id: number;
  name: string;
};

export function createExercise(values: ExerciseValues): Promise<Exercise> {
  return apiPost<ExerciseValues, Exercise>('/calistenia/teacher/exercises', values);
}

export function listExercises(): Promise<Exercise[]> {
  return apiGet<Exercise[]>('/calistenia/teacher/exercises');
}
