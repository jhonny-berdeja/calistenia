import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { useFetch } from '@/lib/use-fetch';

import { listMyRoutines } from './home-service';

export function MyRoutines() {
  const { data, error, loading } = useFetch(listMyRoutines);

  if (loading) {
    return <ActivityIndicator />;
  }
  if (error) {
    return <Text style={styles.error}>{error}</Text>;
  }
  if (!data || data.length === 0) {
    return <Text style={styles.empty}>No routines assigned yet</Text>;
  }

  return (
    <View style={styles.list}>
      {data.map((routine) => (
        <View key={routine.id} style={styles.card}>
          <Text style={styles.routineName}>{routine.name}</Text>
          {routine.exercises.length === 0 ? (
            <Text style={styles.empty}>No exercises yet</Text>
          ) : (
            routine.exercises.map((exercise) => (
              <Text key={exercise.id} style={styles.exercise}>
                • {exercise.name}
              </Text>
            ))
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    width: '100%',
    gap: 12,
  },
  card: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 16,
    gap: 6,
  },
  routineName: {
    fontSize: 18,
    fontWeight: '600',
  },
  exercise: {
    fontSize: 16,
  },
  empty: {
    fontSize: 15,
    color: '#666',
  },
  error: {
    color: '#d00',
    fontSize: 13,
  },
});
