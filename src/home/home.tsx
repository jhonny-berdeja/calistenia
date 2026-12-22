import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { useSession } from '@/lib/session';

import { MyRoutines } from './my-routines';

export function Home() {
  const session = useSession();
  if (!session) {
    return null;
  }

  const { user } = session;
  const isStudent = user.roles.includes('STUDENT');
  const isTeacher = user.roles.includes('TEACHER');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        {user.name} {user.last_name}
      </Text>

      {isStudent && <MyRoutines />}

      {isTeacher && (
        <Pressable style={styles.button} onPress={() => router.push('/admin')}>
          <Text style={styles.buttonText}>Admin</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 24,
    gap: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
  },
  button: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#111',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
