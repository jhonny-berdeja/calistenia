import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { StyleSheet, Text, View } from 'react-native';

import { useFetch } from '@/lib/use-fetch';
import { useSubmit } from '@/lib/use-submit';
import { listRoutines } from '@/routine/routine-service';
import { FormStatus } from '@/ui/form-status';
import { SelectField } from '@/ui/select-field';
import { SubmitButton } from '@/ui/submit-button';

import { routineUserSchema, type RoutineUserValues } from './routine-user-schema';
import { assignRoutineToStudent, listStudents } from './routine-user-service';

export function RoutineUserForm() {
  const students = useFetch(listStudents);
  const routines = useFetch(listRoutines);
  const { submit, error, success } = useSubmit(assignRoutineToStudent, 'Routine assigned to student');
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RoutineUserValues>({
    resolver: zodResolver(routineUserSchema),
    defaultValues: { student_id: 0, routine_id: 0 },
  });

  const onSubmit = handleSubmit(async (values) => {
    if (await submit(values)) {
      reset();
    }
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Assign routine to student</Text>
      <SelectField
        control={control}
        name="student_id"
        placeholder="Select a student"
        options={(students.data ?? []).map((s) => ({
          value: s.id,
          label: `${s.name} ${s.last_name}`,
        }))}
        loading={students.loading}
        loadError={students.error}
        error={errors.student_id?.message}
      />
      <SelectField
        control={control}
        name="routine_id"
        placeholder="Select a routine"
        options={(routines.data ?? []).map((r) => ({ value: r.id, label: r.name }))}
        loading={routines.loading}
        loadError={routines.error}
        error={errors.routine_id?.message}
      />
      <FormStatus error={error} success={success} />
      <SubmitButton label="Assign routine" loading={isSubmitting} onPress={() => onSubmit()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: 400,
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    marginBottom: 8,
  },
});
