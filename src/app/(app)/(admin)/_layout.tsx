import { Redirect, Stack } from 'expo-router';

import { useSession } from '@/lib/session';
import { LogoutButton } from '@/ui/logout-button';

export default function AdminLayout() {
  const session = useSession();

  if (!session?.user.roles.includes('TEACHER')) {
    return <Redirect href="/home" />;
  }

  return (
    <Stack screenOptions={{ headerRight: () => <LogoutButton /> }}>
      <Stack.Screen name="admin" options={{ title: 'Admin' }} />
      <Stack.Screen name="exercise" options={{ title: 'New exercise' }} />
      <Stack.Screen name="routine" options={{ title: 'New routine' }} />
      <Stack.Screen name="routine-exercise" options={{ title: 'Add exercise to routine' }} />
      <Stack.Screen name="routine-user" options={{ title: 'Assign routine' }} />
    </Stack>
  );
}
