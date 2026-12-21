import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { StyleSheet, Text, View } from 'react-native';

import { useSubmit } from '@/lib/use-submit';
import { FormStatus } from '@/ui/form-status';
import { SubmitButton } from '@/ui/submit-button';
import { TextField } from '@/ui/text-field';

import { exerciseSchema, type ExerciseValues } from './exercise-schema';
import { createExercise } from './exercise-service';

export function ExerciseForm() {
  const { submit, error, success } = useSubmit(createExercise, 'Exercise created');
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ExerciseValues>({
    resolver: zodResolver(exerciseSchema),
    defaultValues: { name: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    if (await submit(values)) {
      reset();
    }
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>New exercise</Text>
      <TextField control={control} name="name" placeholder="Name" error={errors.name?.message} />
      <FormStatus error={error} success={success} />
      <SubmitButton label="Create exercise" loading={isSubmitting} onPress={() => onSubmit()} />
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
