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
    </Stack>
  );
}
