import { StyleSheet, Text } from 'react-native';

type FormStatusProps = {
  error: string | null;
  success: string | null;
};

export function FormStatus({ error, success }: FormStatusProps) {
  if (error) {
    return <Text style={styles.error}>{error}</Text>;
  }
  if (success) {
    return <Text style={styles.success}>{success}</Text>;
  }
  return null;
}

const styles = StyleSheet.create({
  error: {
    color: '#d00',
    fontSize: 13,
  },
  success: {
    color: '#0a7a2f',
    fontSize: 13,
  },
});
