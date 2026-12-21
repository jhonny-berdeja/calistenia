import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { setSession } from '@/lib/session';
import { homeRouteFor } from '@/login/home-route';
import { LoginForm } from '@/login/login-form';

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      <LoginForm
        onSuccess={({ token, user }) => {
          setSession({ token, user });
          const route = homeRouteFor(user.roles);
          if (route) {
            router.replace(route);
          }
        }}
        onCreateUser={() => router.push('/create-user')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
});
