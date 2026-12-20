import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useBookings } from '@/context/bookings';
import { usePreOrder } from '@/context/pre-order';
import type { Booking } from '@/types/booking';

export default function BookingConfirmationScreen() {
  const { preparedBooking } = usePreOrder();
  const { addBooking } = useBookings();
  const [savedBooking, setSavedBooking] = useState<Booking | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function confirmBooking() {
    if (!preparedBooking || saving || savedBooking) return;
    setSaving(true);
    setError(null);
    try {
      const saved = await addBooking({
        date: preparedBooking.booking.date,
        time: preparedBooking.booking.time,
        guests: Number(preparedBooking.booking.guests),
        customer: { name: preparedBooking.booking.name, phone: preparedBooking.booking.phone },
        status: 'confirmed',
        preOrder: preparedBooking.items.length > 0 ? {
          created: new Date().toISOString(),
          items: preparedBooking.items.map(({ menuItem, quantity }) => ({ menuItem, quantity })),
          total: preparedBooking.total,
          kitchenStartTime: preparedBooking.kitchenStartTime,
        } : undefined,
      });
      setSavedBooking(saved);
    } catch {
      setError('Your booking could not be saved. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  if (!preparedBooking) {
    return <SafeAreaView style={styles.safeArea}><View style={styles.content}>
      <Text style={styles.title}>Booking confirmation</Text>
      <Text style={styles.detail}>Booking details are missing. Return to Book a Table and continue again.</Text>
      <Link href="/book-a-table" style={styles.link}>Back to Book a Table</Link>
    </View></SafeAreaView>;
  }

  const booking = savedBooking;
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{booking ? 'Booking confirmed' : 'Confirm booking'}</Text>
        {booking && <View style={styles.check}><Text style={styles.checkMark}>✓</Text></View>}
        {booking && <Text style={styles.confirmation}>Confirmation No. {booking.confirmationNumber}</Text>}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Booking details</Text>
          <Text style={styles.detail}>Date: {preparedBooking.booking.date}</Text>
          <Text style={styles.detail}>Time: {preparedBooking.booking.time}</Text>
          <Text style={styles.detail}>Guests: {preparedBooking.booking.guests}</Text>
          <Text style={styles.detail}>Name: {preparedBooking.booking.name}</Text>
          <Text style={styles.detail}>Phone: {preparedBooking.booking.phone}</Text>
          <Text style={styles.status}>Status: {booking?.status ?? 'confirmed'}</Text>
        </View>
        {preparedBooking.items.length > 0 && <View style={styles.card}>
          <Text style={styles.sectionTitle}>Pre-order</Text>
          {preparedBooking.items.map(({ menuItem, quantity }) => (
            <View key={menuItem.id} style={styles.orderRow}>
              <Text style={styles.detail}>{menuItem.name} × {quantity}</Text>
              <Text style={styles.detail}>{(menuItem.price * quantity).toLocaleString('en-US')} UZS</Text>
            </View>
          ))}
          <Text style={styles.total}>Total: {preparedBooking.total.toLocaleString('en-US')} UZS</Text>
          {preparedBooking.kitchenStartTime && <Text style={styles.detail}>Kitchen start time: {preparedBooking.kitchenStartTime}</Text>}
        </View>}

        {error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
        {!booking ? <Pressable accessibilityRole="button" disabled={saving} onPress={confirmBooking}
          style={[styles.primaryButton, saving && styles.disabledButton]}>
          <Text style={styles.primaryText}>{saving ? 'Saving booking…' : 'Confirm booking'}</Text>
        </Pressable> : <Pressable accessibilityRole="button" onPress={() => router.replace('/bookings')}
          style={styles.primaryButton}>
          <Text style={styles.primaryText}>My Bookings</Text>
        </Pressable>}
        <View style={styles.navigation}>
          <Link href="/(tabs)/index" style={styles.link}>Home</Link>
          <Link href="/menu" style={styles.link}>Menu</Link>
          <Link href="/bookings" style={styles.link}>My Bookings</Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAF6EF' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 24, paddingBottom: 36 },
  title: { color: '#2D241E', fontSize: 30, fontWeight: '700', textAlign: 'center' },
  check: { width: 76, height: 76, alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginTop: 18, borderRadius: 38, borderWidth: 3, borderColor: '#356342' },
  checkMark: { color: '#356342', fontSize: 46, fontWeight: '700' },
  confirmation: { color: '#713D27', fontSize: 20, fontWeight: '700', textAlign: 'center', marginVertical: 18 },
  card: { padding: 16, marginTop: 16, borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E9DED0' },
  sectionTitle: { color: '#2D241E', fontSize: 17, fontWeight: '700' },
  detail: { color: '#62564E', fontSize: 15, marginTop: 8 },
  status: { color: '#356342', fontSize: 15, fontWeight: '700', marginTop: 8, textTransform: 'capitalize' },
  orderRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, marginTop: 4 },
  total: { color: '#2D241E', fontSize: 17, fontWeight: '700', marginTop: 16 },
  error: { color: '#A12D20', fontSize: 14, marginTop: 12 },
  primaryButton: { minHeight: 56, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20, marginTop: 20, borderRadius: 14, backgroundColor: '#8A4D31' },
  disabledButton: { opacity: 0.6 },
  primaryText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  navigation: { flexDirection: 'row', justifyContent: 'space-around', borderTopWidth: 1, borderTopColor: '#E9DED0', marginTop: 24, paddingTop: 18 },
  link: { color: '#713D27', fontSize: 15, fontWeight: '600' },
});

