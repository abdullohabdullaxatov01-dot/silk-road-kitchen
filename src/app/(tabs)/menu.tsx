import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MenuCategory, menuCategories, menuItems } from '@/data/menu';
import { usePreOrder } from '@/context/pre-order';

export default function MenuScreen() {
  const [category, setCategory] = useState<MenuCategory>('Starters');
  const { items, booking } = usePreOrder();
  const visibleItems = menuItems.filter((item) => item.category === category);
  const selectedCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>SILK ROAD KITCHEN</Text>
        <Text style={styles.title}>Menu</Text>
        <Text style={styles.intro}>Fresh favourites from our kitchen</Text>
        <View style={styles.categoryRow} accessibilityRole="tablist">
          {menuCategories.map((item) => (
            <Pressable key={item} accessibilityRole="tab" accessibilityState={{ selected: category === item }}
              onPress={() => setCategory(item)} style={[styles.category, category === item && styles.categorySelected]}>
              <Text style={[styles.categoryText, category === item && styles.categoryTextSelected]}>{item}</Text>
            </Pressable>
          ))}
        </View>
        {visibleItems.map((item) => (
          <Link key={item.id} href={{ pathname: '/dish-details/[id]', params: { id: item.id } }} asChild>
            <Pressable accessibilityRole="button" style={styles.card}>
              <View style={styles.dishVisual}>
                <Text style={styles.visualText}>{item.visual}</Text>
                <Text style={styles.visualCaption}>LOCAL DISH</Text>
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.dishName}>{item.name}</Text>
                <Text style={styles.price}>{item.price.toLocaleString('en-US')} UZS</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </Pressable>
          </Link>
        ))}
        {selectedCount > 0 && <View style={styles.selectionNote}>
          <Text style={styles.selectionText}>{selectedCount} {selectedCount === 1 ? 'dish' : 'dishes'} selected for your pre-order</Text>
        </View>}
        {booking && <Link href="/pre-order" asChild>
          <Pressable accessibilityRole="button" style={styles.returnButton}>
            <Text style={styles.returnButtonText}>Return to Pre-order</Text>
          </Pressable>
        </Link>}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FAF6EF',
  },
  content: { width: '100%', maxWidth: 680, alignSelf: 'center', padding: 24, paddingBottom: 32 },
  eyebrow: { color: '#8A4D31', fontSize: 12, fontWeight: '700', letterSpacing: 1.5 },
  title: { color: '#2D241E', fontSize: 34, fontWeight: '700', marginTop: 8 },
  intro: { color: '#62564E', fontSize: 16, marginTop: 4 },
  categoryRow: { flexDirection: 'row', gap: 8, marginTop: 22, marginBottom: 16 },
  category: { flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 22, borderWidth: 1, borderColor: '#D9C8B5', backgroundColor: '#FFFFFF' },
  categorySelected: { backgroundColor: '#8A4D31', borderColor: '#8A4D31' },
  categoryText: { color: '#62564E', fontSize: 13, fontWeight: '600' },
  categoryTextSelected: { color: '#FFFFFF' },
  card: { flexDirection: 'row', alignItems: 'center', minHeight: 112, padding: 12, marginBottom: 12, borderRadius: 16, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E9DED0' },
  dishVisual: { width: 82, height: 82, borderRadius: 12, backgroundColor: '#E9C99F', alignItems: 'center', justifyContent: 'center' },
  visualText: { color: '#713D27', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  visualCaption: { color: '#8A4D31', fontSize: 7, fontWeight: '700', letterSpacing: 0.8, marginTop: 4 },
  cardInfo: { flex: 1, paddingHorizontal: 14 },
  dishName: { color: '#2D241E', fontSize: 16, fontWeight: '700' },
  price: { color: '#8A4D31', fontSize: 14, fontWeight: '700', marginTop: 8 },
  arrow: { color: '#8A4D31', fontSize: 28, paddingHorizontal: 4 },
  selectionNote: { padding: 14, borderRadius: 12, backgroundColor: '#F1E4D2', marginTop: 4 },
  selectionText: { color: '#713D27', fontWeight: '600', textAlign: 'center' },
  returnButton: { minHeight: 52, alignItems: 'center', justifyContent: 'center', marginTop: 14, borderRadius: 12, backgroundColor: '#8A4D31' },
  returnButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});
