import type { ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

export function FormScreen({ children }: { children: ReactNode }) {
  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
});
