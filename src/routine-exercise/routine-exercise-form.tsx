import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { StyleSheet, Text, View } from 'react-native';

import { listExercises } from '@/exercise/exercise-service';
import { useFetch } from '@/lib/use-fetch';
import { useSubmit } from '@/lib/use-submit';
import { listRoutines } from '@/routine/routine-service';
import { FormStatus } from '@/ui/form-status';
import { SelectField } from '@/ui/select-field';
import { SubmitButton } from '@/ui/submit-button';

import { routineExerciseSchema, type RoutineExerciseValues } from './routine-exercise-schema';
import { assignExerciseToRoutine } from './routine-exercise-service';

export function RoutineExerciseForm() {
  const routines = useFetch(listRoutines);
  const exercises = useFetch(listExercises);
  const { submit, error, success } = useSubmit(assignExerciseToRoutine, 'Exercise added to routine');
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RoutineExerciseValues>({
    resolver: zodResolver(routineExerciseSchema),
    defaultValues: { routine_id: 0, exercise_id: 0 },
  });

  const onSubmit = handleSubmit(async (values) => {
    if (await submit(values)) {
      reset();
    }
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add exercise to routine</Text>
      <SelectField
        control={control}
        name="routine_id"
        placeholder="Select a routine"
        options={(routines.data ?? []).map((r) => ({ value: r.id, label: r.name }))}
        loading={routines.loading}
        loadError={routines.error}
        error={errors.routine_id?.message}
      />
      <SelectField
        control={control}
        name="exercise_id"
        placeholder="Select an exercise"
        options={(exercises.data ?? []).map((e) => ({ value: e.id, label: e.name }))}
        loading={exercises.loading}
        loadError={exercises.error}
        error={errors.exercise_id?.message}
      />
      <FormStatus error={error} success={success} />
      <SubmitButton label="Add exercise" loading={isSubmitting} onPress={() => onSubmit()} />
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
