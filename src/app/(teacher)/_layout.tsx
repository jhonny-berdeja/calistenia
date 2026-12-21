import { Redirect, Stack } from 'expo-router';

import { useSession } from '@/lib/session';

export default function TeacherLayout() {
  const session = useSession();

  if (!session?.user.roles.includes('TEACHER')) {
    return <Redirect href="/" />;
  }

  return (
    <Stack>
      <Stack.Screen name="home-teacher" options={{ title: 'Teacher' }} />
      <Stack.Screen name="exercise" options={{ title: 'New exercise' }} />
      <Stack.Screen name="routine" options={{ title: 'New routine' }} />
      <Stack.Screen name="routine-exercise" options={{ title: 'Add exercise to routine' }} />
      <Stack.Screen name="routine-user" options={{ title: 'Assign routine' }} />
    </Stack>
  );
}
