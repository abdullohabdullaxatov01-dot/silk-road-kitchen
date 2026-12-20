import { Link } from 'expo-router';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function BookATableScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text style={styles.title}>Book a table</Text>
        <Text style={styles.message}>Booking details will be available in a later phase.</Text>
        <Link href="/(tabs)/index" asChild>
          <Pressable accessibilityRole="button" style={styles.button}>
            <Text style={styles.buttonText}>Back to Home</Text>
          </Pressable>
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FAF6EF',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    color: '#2D241E',
    fontSize: 30,
    fontWeight: '700',
  },
  message: {
    color: '#62564E',
    fontSize: 16,
    marginTop: 10,
    textAlign: 'center',
  },
  button: {
    minHeight: 56,
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginTop: 24,
    borderRadius: 14,
    backgroundColor: '#8A4D31',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
