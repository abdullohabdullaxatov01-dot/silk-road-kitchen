import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function MenuScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text style={styles.title}>Menu</Text>
        <Text style={styles.message}>Our menu is coming soon.</Text>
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
  },
});
