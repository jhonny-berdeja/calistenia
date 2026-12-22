import { Redirect, Stack } from 'expo-router';

import { useSession } from '@/lib/session';
import { LogoutButton } from '@/ui/logout-button';

export default function AppLayout() {
  const session = useSession();

  if (!session) {
    return <Redirect href="/" />;
  }

  return (
    <Stack screenOptions={{ headerRight: () => <LogoutButton /> }}>
      <Stack.Screen name="home" options={{ title: 'Home' }} />
      <Stack.Screen name="(admin)" options={{ headerShown: false }} />
    </Stack>
  );
}
