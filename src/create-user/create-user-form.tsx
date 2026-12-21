import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm, type Control } from 'react-hook-form';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';

import { createUserSchema, type CreateUserValues } from './create-user-schema';
import type { CreatedUser } from './create-user-service';
import { useCreateUser } from './use-create-user';

type CreateUserFormProps = {
  onSuccess: (user: CreatedUser) => void;
  onBack: () => void;
};

type FieldProps = {
  control: Control<CreateUserValues>;
  name: keyof CreateUserValues;
  placeholder: string;
  error?: string;
} & Pick<
  TextInputProps,
  'keyboardType' | 'autoCapitalize' | 'secureTextEntry' | 'textContentType' | 'autoCorrect'
>;

function Field({ control, name, placeholder, error, ...inputProps }: FieldProps) {
  return (
    <View style={styles.field}>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={styles.input}
            placeholder={placeholder}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            {...inputProps}
          />
        )}
      />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

export function CreateUserForm({ onSuccess, onBack }: CreateUserFormProps) {
  const { submit, error } = useCreateUser();
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateUserValues>({
    resolver: zodResolver(createUserSchema),
    defaultValues: { name: '', last_name: '', email: '', phone: '', password: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    const user = await submit(values);
    if (user) {
      onSuccess(user);
    }
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create account</Text>

      <Field control={control} name="name" placeholder="Name" error={errors.name?.message} />
      <Field
        control={control}
        name="last_name"
        placeholder="Last name"
        error={errors.last_name?.message}
      />
      <Field
        control={control}
        name="email"
        placeholder="Email"
        error={errors.email?.message}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        textContentType="emailAddress"
      />
      <Field
        control={control}
        name="phone"
        placeholder="Phone"
        error={errors.phone?.message}
        keyboardType="phone-pad"
        textContentType="telephoneNumber"
      />
      <Field
        control={control}
        name="password"
        placeholder="Password"
        error={errors.password?.message}
        autoCapitalize="none"
        secureTextEntry
        textContentType="newPassword"
      />

      {error && <Text style={styles.error}>{error}</Text>}

      <Pressable
        style={[styles.button, isSubmitting && styles.buttonDisabled]}
        onPress={() => onSubmit()}
        disabled={isSubmitting}>
        {isSubmitting ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Create account</Text>
        )}
      </Pressable>

      <Pressable style={styles.linkButton} onPress={onBack}>
        <Text style={styles.linkText}>Back to login</Text>
      </Pressable>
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
  field: {
    gap: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  error: {
    color: '#d00',
    fontSize: 13,
  },
  button: {
    backgroundColor: '#111',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  linkButton: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  linkText: {
    fontSize: 15,
    textDecorationLine: 'underline',
  },
});
