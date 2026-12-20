import { Link, router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { usePreOrder } from '@/context/pre-order';

function localDateValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function makeTimeSlots() {
  return Array.from({ length: 24 }, (_, index) => {
    const minutes = 11 * 60 + index * 30;
    return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
  });
}

export default function BookATableScreen() {
  const { items } = usePreOrder();
  const [date, setDate] = useState(() => localDateValue(new Date()));
  const [time, setTime] = useState('');
  const [guestText, setGuestText] = useState('2');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const times = useMemo(makeTimeSlots, []);

  const today = localDateValue(new Date());
  const dateParts = date.split('-').map(Number);
  const parsedDate = new Date(dateParts[0], (dateParts[1] ?? 1) - 1, dateParts[2] ?? 1);
  const validDateFormat = /^\d{4}-\d{2}-\d{2}$/.test(date)
    && !Number.isNaN(parsedDate.getTime())
    && localDateValue(parsedDate) === date;
  const guestCount = Number(guestText);
  const validGuestCount = /^\d+$/.test(guestText) && Number.isInteger(guestCount) && guestCount >= 1 && guestCount <= 12;
  const validTime = times.includes(time) && (date !== today || time > new Date().toTimeString().slice(0, 5));
  const errors = {
    date: !validDateFormat ? 'Enter a valid date in YYYY-MM-DD format.' : date < today ? 'Choose today or a future date.' : '',
    time: !times.includes(time) ? 'Choose an available time.' : date === today && !validTime ? 'Choose a time later than now.' : '',
    guests: validGuestCount ? '' : 'Enter a whole number from 1 to 12.',
    name: name.trim() ? '' : 'Enter your name.',
    phone: phone.trim() ? '' : 'Enter your phone number.',
  };
  const canContinue = validDateFormat && date >= today && validTime && validGuestCount && Boolean(name.trim()) && Boolean(phone.trim());

  function continueToPreOrder() {
    setSubmitted(true);
    if (!canContinue) return;
    router.push({ pathname: '/pre-order', params: { date, time, guests: String(guestCount), name: name.trim(), phone: phone.trim() } });
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Book a table</Text>
        <Text style={styles.intro}>Enter your booking details to continue.</Text>

        <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
        <TextInput accessibilityLabel="Booking date" value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" style={styles.input} />
        {submitted && Boolean(errors.date) && <Text accessibilityRole="alert" style={styles.error}>{errors.date}</Text>}

        <Text style={styles.label}>Time</Text>
        <View style={styles.timeGrid}>
          {times.map((slot) => (
            <Pressable key={slot} accessibilityRole="button" accessibilityState={{ selected: time === slot }} onPress={() => setTime(slot)} style={[styles.timeChoice, time === slot && styles.timeSelected]}>
              <Text style={[styles.timeText, time === slot && styles.timeTextSelected]}>{slot}</Text>
            </Pressable>
          ))}
        </View>
        {submitted && Boolean(errors.time) && <Text accessibilityRole="alert" style={styles.error}>{errors.time}</Text>}

        <Text style={styles.label}>Guests (1-12)</Text>
        <TextInput accessibilityLabel="Guest count" value={guestText} onChangeText={setGuestText} keyboardType="number-pad" style={styles.input} />
        {submitted && Boolean(errors.guests) && <Text accessibilityRole="alert" style={styles.error}>{errors.guests}</Text>}

        <Text style={styles.label}>Name</Text>
        <TextInput accessibilityLabel="Customer name" value={name} onChangeText={setName} autoCapitalize="words" style={styles.input} />
        {submitted && Boolean(errors.name) && <Text accessibilityRole="alert" style={styles.error}>{errors.name}</Text>}

        <Text style={styles.label}>Phone</Text>
        <TextInput accessibilityLabel="Phone number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" style={styles.input} />
        {submitted && Boolean(errors.phone) && <Text accessibilityRole="alert" style={styles.error}>{errors.phone}</Text>}

        {items.length > 0 && <View style={styles.selectionCard}>
          <Text style={styles.selectionTitle}>Selected dishes</Text>
          {items.map(({ menuItem, quantity }) => <Text key={menuItem.id} style={styles.selectionItem}>{menuItem.name} · {quantity}</Text>)}
        </View>}
        <Pressable accessibilityRole="button" onPress={continueToPreOrder} style={styles.continueButton}>
          <Text style={styles.continueText}>Continue to Pre-order</Text>
        </Pressable>
        <Link href="/menu" style={styles.menuLink}>Add more dishes from Menu</Link>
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
  label: { color: '#2D241E', fontSize: 16, fontWeight: '600', marginTop: 14, marginBottom: 7 },
  input: { minHeight: 48, borderWidth: 1, borderColor: '#CDBDAE', borderRadius: 10, backgroundColor: '#FFFFFF', paddingHorizontal: 12, color: '#2D241E', fontSize: 16 },
  error: { color: '#A12D20', fontSize: 14, marginTop: 5 },
  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  timeChoice: { minWidth: 68, minHeight: 40, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#CDBDAE', borderRadius: 9, backgroundColor: '#FFFFFF' },
  timeSelected: { backgroundColor: '#8A4D31', borderColor: '#8A4D31' },
  timeText: { color: '#2D241E', fontSize: 14 },
  timeTextSelected: { color: '#FFFFFF', fontWeight: '700' },
  selectionCard: { padding: 16, marginTop: 20, borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E9DED0' },
  selectionTitle: { color: '#2D241E', fontSize: 16, fontWeight: '700' },
  selectionItem: { color: '#62564E', fontSize: 14, marginTop: 8 },
  continueButton: { minHeight: 56, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20, marginTop: 22, borderRadius: 14, backgroundColor: '#8A4D31' },
  continueText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  menuLink: { color: '#713D27', fontSize: 15, fontWeight: '700', alignSelf: 'center', padding: 12, marginTop: 6 },
  navigation: { flexDirection: 'row', justifyContent: 'space-around', borderTopWidth: 1, borderTopColor: '#E9DED0', marginTop: 16, paddingTop: 18 },
  navLink: { color: '#713D27', fontSize: 15, fontWeight: '600' },
});

