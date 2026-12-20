import { Link, useLocalSearchParams } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { usePreOrder } from '@/context/pre-order';

export default function PreOrderScreen() {
  const { date, time, guests, name, phone } = useLocalSearchParams<{
    date: string;
    time: string;
    guests: string;
    name: string;
    phone: string;
  }>();
  const { items } = usePreOrder();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Pre-order</Text>
        <Text style={styles.intro}>Your booking details are ready.</Text>
        <View style={styles.card}>
          <Text style={styles.detail}>Date: {date}</Text>
          <Text style={styles.detail}>Time: {time}</Text>
          <Text style={styles.detail}>Guests: {guests}</Text>
          <Text style={styles.detail}>Name: {name}</Text>
          <Text style={styles.detail}>Phone: {phone}</Text>
        </View>
        {items.length > 0 && <View style={styles.card}>
          <Text style={styles.sectionTitle}>Selected dishes</Text>
          {items.map(({ menuItem, quantity }) => <Text key={menuItem.id} style={styles.detail}>{menuItem.name} · {quantity}</Text>)}
        </View>}
        <Text style={styles.note}>Pre-order options will be available in the next phase.</Text>
        <View style={styles.navigation}>
          <Link href="/" style={styles.navLink}>Home</Link>
          <Link href="/menu" style={styles.navLink}>Menu</Link>
          <Link href="/bookings" style={styles.navLink}>My Bookings</Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAF6EF' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 24 },
  title: { color: '#2D241E', fontSize: 30, fontWeight: '700' },
  intro: { color: '#62564E', fontSize: 16, marginTop: 8, marginBottom: 20 },
  card: { padding: 16, marginBottom: 14, borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E9DED0' },
  detail: { color: '#2D241E', fontSize: 16, marginTop: 7 },
  sectionTitle: { color: '#2D241E', fontSize: 17, fontWeight: '700' },
  note: { color: '#62564E', fontSize: 15, marginTop: 10 },
  navigation: { flexDirection: 'row', justifyContent: 'space-around', borderTopWidth: 1, borderTopColor: '#E9DED0', marginTop: 24, paddingTop: 18 },
  navLink: { color: '#713D27', fontSize: 15, fontWeight: '600' },
});
