import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { getMenuItem } from '@/data/menu';
import { usePreOrder } from '@/context/pre-order';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = getMenuItem(id);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem, items } = usePreOrder();
  const router = useRouter();
  const savedQuantity = items.find((orderItem) => orderItem.menuItem.id === item?.id)?.quantity ?? 0;

  if (!item) {
    return <SafeAreaView style={styles.safeArea}><View style={styles.content}>
      <Text style={styles.title}>Dish not found</Text>
      <Link href="/menu" style={styles.backLink}>Back to menu</Link>
    </View></SafeAreaView>;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>‹  Back to menu</Text>
        </Pressable>
        <View style={styles.photoPlaceholder} accessibilityLabel={`${item.name} local placeholder visual`}>
          <Text style={styles.photoWord}>{item.visual}</Text>
          <Text style={styles.photoCaption}>LOCAL DISH VISUAL</Text>
        </View>
        <Text style={styles.category}>{item.category.toUpperCase()}</Text>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <View style={styles.infoCard}>
          <View>
            <Text style={styles.infoLabel}>PRICE</Text>
            <Text style={styles.price}>{item.price.toLocaleString('en-US')} UZS</Text>
          </View>
          <View style={styles.timeBlock}>
            <Text style={styles.infoLabel}>PREPARATION</Text>
            <Text style={styles.time}>{item.prepMinutes} minutes</Text>
          </View>
        </View>
        <Text style={styles.quantityLabel}>Quantity</Text>
        <View style={styles.quantityRow}>
          <Pressable accessibilityRole="button" accessibilityLabel="Decrease quantity" disabled={quantity <= 1}
            onPress={() => setQuantity((current) => Math.max(1, current - 1))} style={[styles.quantityButton, quantity <= 1 && styles.disabledButton]}>
            <Text style={styles.quantityButtonText}>−</Text>
          </Pressable>
          <Text accessibilityLiveRegion="polite" style={styles.quantityValue}>{quantity}</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Increase quantity"
            onPress={() => setQuantity((current) => current + 1)} style={styles.quantityButton}>
            <Text style={styles.quantityButtonText}>+</Text>
          </Pressable>
        </View>
        <Pressable accessibilityRole="button" onPress={() => { addItem(item, quantity); setAdded(true); }} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Add to pre-order</Text>
        </Pressable>
        {added && <Text style={styles.confirmation}>{quantity} {quantity === 1 ? 'portion' : 'portions'} added. Your selection is saved in this session.</Text>}
        {savedQuantity > 0 && <Text style={styles.savedText}>Already in pre-order: {savedQuantity}</Text>}
        <Link href="/book-a-table" asChild>
          <Pressable accessibilityRole="button" style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Book a table</Text>
          </Pressable>
        </Link>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAF6EF' },
  content: { width: '100%', maxWidth: 680, alignSelf: 'center', padding: 24, paddingBottom: 36 },
  backButton: { alignSelf: 'flex-start', paddingVertical: 8 },
  backText: { color: '#713D27', fontSize: 15, fontWeight: '600' },
  photoPlaceholder: { height: 230, marginTop: 10, borderRadius: 20, backgroundColor: '#E9C99F', alignItems: 'center', justifyContent: 'center' },
  photoWord: { color: '#713D27', fontSize: 34, fontWeight: '800', letterSpacing: 4 },
  photoCaption: { color: '#8A4D31', fontSize: 11, fontWeight: '700', letterSpacing: 1.2, marginTop: 8 },
  category: { color: '#8A4D31', fontSize: 12, fontWeight: '700', letterSpacing: 1.3, marginTop: 22 },
  title: { color: '#2D241E', fontSize: 30, lineHeight: 36, fontWeight: '700', marginTop: 6 },
  description: { color: '#62564E', fontSize: 16, lineHeight: 24, marginTop: 10 },
  infoCard: { flexDirection: 'row', justifyContent: 'space-between', padding: 18, marginTop: 22, borderRadius: 16, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E9DED0' },
  infoLabel: { color: '#8A4D31', fontSize: 11, letterSpacing: 1, fontWeight: '700' },
  price: { color: '#2D241E', fontSize: 17, fontWeight: '700', marginTop: 6 },
  timeBlock: { alignItems: 'flex-end' },
  time: { color: '#2D241E', fontSize: 16, fontWeight: '600', marginTop: 6 },
  quantityLabel: { color: '#2D241E', fontSize: 16, fontWeight: '700', marginTop: 22, textAlign: 'center' },
  quantityRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 24, marginTop: 12 },
  quantityButton: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F1E4D2' },
  disabledButton: { opacity: 0.45 },
  quantityButtonText: { color: '#713D27', fontSize: 28, lineHeight: 32 },
  quantityValue: { minWidth: 26, color: '#2D241E', fontSize: 22, fontWeight: '700', textAlign: 'center' },
  primaryButton: { minHeight: 56, alignItems: 'center', justifyContent: 'center', marginTop: 18, borderRadius: 14, backgroundColor: '#8A4D31' },
  primaryButtonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
  confirmation: { color: '#356342', fontSize: 14, fontWeight: '600', textAlign: 'center', marginTop: 12 },
  savedText: { color: '#62564E', fontSize: 14, textAlign: 'center', marginTop: 6 },
  secondaryButton: { minHeight: 56, alignItems: 'center', justifyContent: 'center', marginTop: 14, borderRadius: 14, borderWidth: 2, borderColor: '#8A4D31' },
  secondaryButtonText: { color: '#713D27', fontSize: 17, fontWeight: '700' },
  backLink: { color: '#713D27', marginTop: 16 },
});
