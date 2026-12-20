import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useBookings } from '@/context/bookings';

export default function BookingsScreen() {
  const { bookings, loading, error, cancel } = useBookings();
  const [actionError, setActionError] = useState<string | null>(null);

  async function cancelBooking(id: string) {
    setActionError(null);
    try {
      await cancel(id);
    } catch {
      setActionError('This booking could not be cancelled. Please try again.');
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>My Bookings</Text>
        {loading && <Text style={styles.message}>Loading bookings…</Text>}
        {!loading && error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
        {!loading && !error && bookings.length === 0 && <Text style={styles.message}>You have no saved bookings yet.</Text>}
        {actionError && <Text accessibilityRole="alert" style={styles.error}>{actionError}</Text>}
        {bookings.map((booking) => (
          <View key={booking.id} style={styles.card}>
            <Text style={styles.date}>{booking.date} at {booking.time}, {booking.guests} guests</Text>
            <Text style={[styles.status, booking.status === 'cancelled' && styles.cancelledStatus]}>Status: {booking.status}</Text>
            <Text style={styles.detail}>Confirmation No. {booking.confirmationNumber}</Text>
            <Text style={styles.detail}>Name: {booking.customer.name}</Text>
            {booking.preOrder && <View style={styles.order}>
              <Text style={styles.sectionTitle}>Pre-order</Text>
              {booking.preOrder.items.map((item) => <Text key={item.menuItem.id} style={styles.detail}>
                {item.menuItem.name} × {item.quantity}
              </Text>)}
              <Text style={styles.total}>{booking.preOrder.total.toLocaleString('en-US')} UZS</Text>
            </View>}
            {booking.status !== 'cancelled' && <Pressable accessibilityRole="button"
              accessibilityLabel={`Cancel booking ${booking.confirmationNumber}`}
              onPress={() => { void cancelBooking(booking.id); }} style={styles.cancelButton}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>}
          </View>
        ))}
        <View style={styles.navigation}>
          <Link href="/(tabs)/index" style={styles.navLink}>Home</Link>
          <Link href="/menu" style={styles.navLink}>Menu</Link>
          <Link href="/bookings" style={styles.navLink}>My Bookings</Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAF6EF' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 24, paddingBottom: 36 },
  title: { color: '#2D241E', fontSize: 30, fontWeight: '700', marginBottom: 18 },
  message: { color: '#62564E', fontSize: 16, marginTop: 10 },
  error: { color: '#A12D20', fontSize: 14, lineHeight: 21, marginTop: 10 },
  card: { padding: 16, marginBottom: 14, borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E9DED0' },
  date: { color: '#2D241E', fontSize: 17, fontWeight: '700' },
  status: { color: '#356342', fontSize: 15, fontWeight: '700', textTransform: 'capitalize', marginTop: 8 },
  cancelledStatus: { color: '#62564E' },
  detail: { color: '#62564E', fontSize: 14, marginTop: 7 },
  order: { marginTop: 14, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#EEE5DB' },
  sectionTitle: { color: '#2D241E', fontSize: 15, fontWeight: '700' },
  total: { color: '#2D241E', fontSize: 15, fontWeight: '700', marginTop: 8 },
  cancelButton: { minHeight: 42, alignSelf: 'flex-end', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 22, marginTop: 14, borderWidth: 1, borderColor: '#8A4D31', borderRadius: 9 },
  cancelText: { color: '#713D27', fontSize: 15, fontWeight: '700' },
  navigation: { flexDirection: 'row', justifyContent: 'space-around', borderTopWidth: 1, borderTopColor: '#E9DED0', marginTop: 16, paddingTop: 18 },
  navLink: { color: '#713D27', fontSize: 15, fontWeight: '600' },
});

