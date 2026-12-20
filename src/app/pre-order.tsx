import { Link, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { usePreOrder } from '@/context/pre-order';

const TWO_HOURS_MS = 2 * 60 * 60 * 1000;

function bookingDateTime(date: string, time: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) return null;
  const [year, month, day] = date.split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  const value = new Date(year, month - 1, day, hour, minute);
  if (value.getFullYear() !== year || value.getMonth() !== month - 1 || value.getDate() !== day
    || value.getHours() !== hour || value.getMinutes() !== minute) return null;
  return value;
}

function formatDateTime(value: Date) {
  const date = `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}`;
  const time = `${String(value.getHours()).padStart(2, '0')}:${String(value.getMinutes()).padStart(2, '0')}`;
  return `${date} at ${time}`;
}

export default function PreOrderScreen() {
  const params = useLocalSearchParams<{ date?: string; time?: string; guests?: string; name?: string; phone?: string }>();
  const { items, booking, setBooking, setQuantity, prepareBooking, preparedBooking } = usePreOrder();
  const [cutoffAttemptTime, setCutoffAttemptTime] = useState<number | null>(null);
  const currentBooking = params.date && params.time && params.guests && params.name && params.phone
    ? { date: params.date, time: params.time, guests: params.guests, name: params.name, phone: params.phone }
    : booking;

  useEffect(() => {
    if (params.date && params.time && params.guests && params.name && params.phone
      && (booking?.date !== params.date || booking.time !== params.time || booking.guests !== params.guests
        || booking.name !== params.name || booking.phone !== params.phone)) {
      setBooking({ date: params.date, time: params.time, guests: params.guests, name: params.name, phone: params.phone });
    }
  }, [params.date, params.time, params.guests, params.name, params.phone, booking, setBooking]);

  const bookingAt = currentBooking ? bookingDateTime(currentBooking.date, currentBooking.time) : null;
  const cutoffPassed = items.length > 0 && (!bookingAt || bookingAt.getTime() - (cutoffAttemptTime ?? Date.now()) < TWO_HOURS_MS);
  const total = items.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  const longestPrepMinutes = items.reduce((longest, item) => Math.max(longest, item.menuItem.prepMinutes), 0);
  const kitchenStart = bookingAt && items.length > 0
    ? new Date(bookingAt.getTime() - longestPrepMinutes * 60 * 1000)
    : null;

  function continueToConfirmation() {
    const now = Date.now();
    setCutoffAttemptTime(now);
    if (items.length > 0 && (!bookingAt || bookingAt.getTime() - now < TWO_HOURS_MS)) return;
    if (!currentBooking || !bookingAt || cutoffPassed) return;
    prepareBooking({
      booking: currentBooking,
      items: items.map((item) => ({ ...item })),
      total,
      kitchenStartTime: kitchenStart ? formatDateTime(kitchenStart) : null,
    });
    router.push('/booking-confirmation');
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Pre-order</Text>
        <Text style={styles.intro}>Review your booking and choose dishes to prepare.</Text>
        {currentBooking && <View style={styles.card}>
          <Text style={styles.sectionTitle}>Booking details</Text>
          <Text style={styles.detail}>Date: {currentBooking.date}</Text>
          <Text style={styles.detail}>Time: {currentBooking.time}</Text>
          <Text style={styles.detail}>Guests: {currentBooking.guests}</Text>
          <Text style={styles.detail}>Name: {currentBooking.name}</Text>
          <Text style={styles.detail}>Phone: {currentBooking.phone}</Text>
        </View>}

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Dishes</Text>
          {items.length === 0 && <Text style={styles.detail}>No dishes added yet. Pre-ordering is optional.</Text>}
          {items.map(({ menuItem, quantity }) => {
            const subtotal = menuItem.price * quantity;
            return <View key={menuItem.id} style={styles.itemRow}>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{menuItem.name}</Text>
                <Text style={styles.detail}>{menuItem.price.toLocaleString('en-US')} UZS each</Text>
                <Text style={styles.subtotal}>Subtotal: {subtotal.toLocaleString('en-US')} UZS</Text>
              </View>
              <View style={styles.quantityControls}>
                <Pressable accessibilityRole="button" accessibilityLabel={`Decrease ${menuItem.name} quantity`}
                  disabled={quantity <= 1} onPress={() => setQuantity(menuItem.id, quantity - 1)}
                  style={[styles.quantityButton, quantity <= 1 && styles.disabledButton]}>
                  <Text style={styles.quantityButtonText}>-</Text>
                </Pressable>
                <Text accessibilityLiveRegion="polite" style={styles.quantity}>{quantity}</Text>
                <Pressable accessibilityRole="button" accessibilityLabel={`Increase ${menuItem.name} quantity`}
                  onPress={() => setQuantity(menuItem.id, quantity + 1)} style={styles.quantityButton}>
                  <Text style={styles.quantityButtonText}>+</Text>
                </Pressable>
              </View>
            </View>;
          })}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.total}>{total.toLocaleString('en-US')} UZS</Text>
          </View>
          <Text style={styles.detail}>Kitchen start time: {kitchenStart ? formatDateTime(kitchenStart) : 'Not set until dishes are added'}</Text>
        </View>

        <Link href="/menu" asChild>
          <Pressable accessibilityRole="button" style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Add dishes</Text>
          </Pressable>
        </Link>

        {cutoffPassed && <Text accessibilityRole="alert" style={styles.error}>
          Pre-ordering closes two hours before your booking. This booking is less than two hours away, so you cannot submit a pre-order.
        </Text>}
        {!currentBooking && <Text accessibilityRole="alert" style={styles.error}>Booking details are missing. Return to Book a Table and continue again.</Text>}

        <Pressable accessibilityRole="button" disabled={!currentBooking || !bookingAt || cutoffPassed}
          onPress={continueToConfirmation} style={[styles.primaryButton, (!currentBooking || !bookingAt || cutoffPassed) && styles.disabledPrimary]}>
          <Text style={styles.primaryButtonText}>Continue to Booking Confirmation</Text>
        </Pressable>
        {preparedBooking && <Text accessibilityRole="status" style={styles.readyMessage}>
          Booking and pre-order details are ready for Booking Confirmation.
        </Text>}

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
  title: { color: '#2D241E', fontSize: 30, fontWeight: '700' },
  intro: { color: '#62564E', fontSize: 16, marginTop: 8, marginBottom: 20 },
  card: { padding: 16, marginBottom: 14, borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E9DED0' },
  sectionTitle: { color: '#2D241E', fontSize: 17, fontWeight: '700' },
  detail: { color: '#62564E', fontSize: 14, marginTop: 7 },
  itemRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#EEE5DB' },
  itemInfo: { flex: 1, paddingRight: 12 },
  itemName: { color: '#2D241E', fontSize: 16, fontWeight: '700' },
  subtotal: { color: '#713D27', fontSize: 14, fontWeight: '600', marginTop: 5 },
  quantityControls: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  quantityButton: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: 18, backgroundColor: '#F1E4D2' },
  disabledButton: { opacity: 0.45 },
  quantityButtonText: { color: '#713D27', fontSize: 22, fontWeight: '600' },
  quantity: { minWidth: 22, color: '#2D241E', fontSize: 17, fontWeight: '700', textAlign: 'center' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 },
  totalLabel: { color: '#2D241E', fontSize: 17, fontWeight: '700' },
  total: { color: '#713D27', fontSize: 17, fontWeight: '700' },
  secondaryButton: { minHeight: 52, alignItems: 'center', justifyContent: 'center', marginBottom: 12, borderRadius: 12, borderWidth: 2, borderColor: '#8A4D31' },
  secondaryButtonText: { color: '#713D27', fontSize: 16, fontWeight: '700' },
  error: { color: '#A12D20', fontSize: 14, lineHeight: 21, marginTop: 8 },
  primaryButton: { minHeight: 56, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, marginTop: 12, borderRadius: 14, backgroundColor: '#8A4D31' },
  disabledPrimary: { opacity: 0.5 },
  primaryButtonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700', textAlign: 'center' },
  readyMessage: { color: '#356342', fontSize: 14, fontWeight: '600', textAlign: 'center', marginTop: 12 },
  navigation: { flexDirection: 'row', justifyContent: 'space-around', borderTopWidth: 1, borderTopColor: '#E9DED0', marginTop: 24, paddingTop: 18 },
  navLink: { color: '#713D27', fontSize: 15, fontWeight: '600' },
});

