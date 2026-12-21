import { StyleSheet, Text, View } from 'react-native';

export function HomeTeacher() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, teacher</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
  },
});
