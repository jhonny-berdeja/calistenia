import { router } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { CreateUserForm } from '@/create-user/create-user-form';

export default function CreateUserScreen() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled">
      <CreateUserForm onSuccess={() => router.replace('/')} onBack={() => router.back()} />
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
