import { Link } from 'expo-router';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { usePreOrder } from '@/context/pre-order';

export default function BookATableScreen() {
  const { items } = usePreOrder();
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text style={styles.title}>Book a table</Text>
        <Text style={styles.message}>Booking details will be available in a later phase.</Text>
        {items.length > 0 && (
          <View style={styles.selectionCard}>
            <Text style={styles.selectionTitle}>Pre-order selection</Text>
            {items.map(({ menuItem, quantity }) => (
              <Text key={menuItem.id} style={styles.selectionItem}>
                {menuItem.name} · {quantity}
              </Text>
            ))}
          </View>
        )}
        <Link href="/menu" asChild>
          <Pressable accessibilityRole="button" style={styles.menuButton}>
            <Text style={styles.menuButtonText}>Add more dishes from Menu</Text>
          </Pressable>
        </Link>
        <Link href="/" asChild>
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
  selectionCard: {
    width: '100%',
    maxWidth: 420,
    padding: 16,
    marginTop: 22,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E9DED0',
  },
  selectionTitle: { color: '#2D241E', fontSize: 16, fontWeight: '700' },
  selectionItem: { color: '#62564E', fontSize: 14, marginTop: 8 },
  menuButton: { minHeight: 48, justifyContent: 'center', paddingHorizontal: 18, marginTop: 12 },
  menuButtonText: { color: '#713D27', fontSize: 15, fontWeight: '700' },
});
