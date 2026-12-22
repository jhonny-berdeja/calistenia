import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const ACTIONS: { label: string; href: Href }[] = [
  { label: 'New exercise', href: '/exercise' },
  { label: 'New routine', href: '/routine' },
  { label: 'Add exercise to routine', href: '/routine-exercise' },
  { label: 'Assign routine to student', href: '/routine-user' },
];

export function Admin() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin</Text>
      <View style={styles.actions}>
        {ACTIONS.map((action) => (
          <Pressable
            key={action.label}
            style={styles.button}
            onPress={() => router.push(action.href)}>
            <Text style={styles.buttonText}>{action.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
  },
  actions: {
    width: '100%',
    maxWidth: 400,
    gap: 12,
  },
  button: {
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
