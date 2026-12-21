import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { StyleSheet, Text, View } from 'react-native';

import { useSubmit } from '@/lib/use-submit';
import { FormStatus } from '@/ui/form-status';
import { SubmitButton } from '@/ui/submit-button';
import { TextField } from '@/ui/text-field';

import { routineSchema, type RoutineValues } from './routine-schema';
import { createRoutine } from './routine-service';

export function RoutineForm() {
  const { submit, error, success } = useSubmit(createRoutine, 'Routine created');
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RoutineValues>({
    resolver: zodResolver(routineSchema),
    defaultValues: { name: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    if (await submit(values)) {
      reset();
    }
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>New routine</Text>
      <TextField control={control} name="name" placeholder="Name" error={errors.name?.message} />
      <FormStatus error={error} success={success} />
      <SubmitButton label="Create routine" loading={isSubmitting} onPress={() => onSubmit()} />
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
