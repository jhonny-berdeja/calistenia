import { apiGet, apiPost } from '@/lib/api';

import type { RoutineUserValues } from './routine-user-schema';

export type Student = {
  id: number;
  name: string;
  last_name: string;
  email: string;
};

export type StudentRoutine = {
  student_id: number;
  routine_id: number;
};

export function listStudents(): Promise<Student[]> {
  return apiGet<Student[]>('/calistenia/teacher/students');
}

export function assignRoutineToStudent({
  student_id,
  routine_id,
}: RoutineUserValues): Promise<StudentRoutine> {
  return apiPost<{ routine_id: number }, StudentRoutine>(
    `/calistenia/teacher/students/${student_id}/routines`,
    { routine_id },
  );
}
