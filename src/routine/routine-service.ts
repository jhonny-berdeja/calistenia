import { apiGet, apiPost } from '@/lib/api';

import type { RoutineValues } from './routine-schema';

export type Routine = {
  id: number;
  name: string;
};

export function createRoutine(values: RoutineValues): Promise<Routine> {
  return apiPost<RoutineValues, Routine>('/calistenia/teacher/routines', values);
}

export function listRoutines(): Promise<Routine[]> {
  return apiGet<Routine[]>('/calistenia/teacher/routines');
}
