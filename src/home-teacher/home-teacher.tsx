import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export function HomeTeacher() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, teacher</Text>
      <View style={styles.links}>
        <Link href="/exercise" style={styles.link}>
          New exercise
        </Link>
        <Link href="/routine" style={styles.link}>
          New routine
        </Link>
        <Link href="/routine-exercise" style={styles.link}>
          Add exercise to routine
        </Link>
        <Link href="/routine-user" style={styles.link}>
          Assign routine to student
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
  },
  links: {
    gap: 12,
    alignItems: 'center',
  },
  link: {
    fontSize: 16,
    textDecorationLine: 'underline',
  },
});
