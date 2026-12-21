import { Picker } from '@react-native-picker/picker';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export type SelectOption = {
  value: number;
  label: string;
};

type SelectFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  placeholder: string;
  options: SelectOption[];
  loading: boolean;
  loadError: string | null;
  error?: string;
};

export function SelectField<T extends FieldValues>({
  control,
  name,
  placeholder,
  options,
  loading,
  loadError,
  error,
}: SelectFieldProps<T>) {
  if (loading) {
    return <ActivityIndicator />;
  }
  if (loadError) {
    return <Text style={styles.error}>{loadError}</Text>;
  }

  return (
    <View style={styles.field}>
      <View style={styles.pickerBox}>
        <Controller
          control={control}
          name={name}
          render={({ field: { onChange, value } }) => (
            <Picker selectedValue={value} onValueChange={(next) => onChange(Number(next))}>
              <Picker.Item label={placeholder} value={0} />
              {options.map((option) => (
                <Picker.Item key={option.value} label={option.label} value={option.value} />
              ))}
            </Picker>
          )}
        />
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: 4,
  },
  pickerBox: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    overflow: 'hidden',
  },
  error: {
    color: '#d00',
    fontSize: 13,
  },
});
