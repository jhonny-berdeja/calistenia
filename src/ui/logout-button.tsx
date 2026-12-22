import { router } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

import { setSession } from '@/lib/session';

export function LogoutButton() {
  function logout() {
    setSession(null);
    router.replace('/');
  }

  return (
    <Pressable onPress={logout} hitSlop={8}>
      <Text style={styles.text}>Log out</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    textDecorationLine: 'underline',
  },
});
