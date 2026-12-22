import { apiGet } from '@/lib/api';

export type MyExercise = {
  id: number;
  name: string;
};

export type MyRoutine = {
  id: number;
  name: string;
  exercises: MyExercise[];
};

export function listMyRoutines(): Promise<MyRoutine[]> {
  return apiGet<MyRoutine[]>('/calistenia/student/routines');
}
