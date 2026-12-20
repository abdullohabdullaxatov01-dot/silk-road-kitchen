import { useRouter } from 'expo-router';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>TASHKENT · FAMILY RESTAURANT</Text>
        <Text style={styles.title}>Silk Road Kitchen</Text>
        <Text style={styles.intro}>
          Gather around the table for the flavours of the Silk Road.
        </Text>

        <View
          accessibilityLabel="Temporary restaurant photo placeholder"
          style={styles.photoPlaceholder}>
          <View style={styles.photoFrame}>
            <Text style={styles.photoInitials}>SRK</Text>
            <Text style={styles.photoCaption}>Restaurant photo coming soon</Text>
          </View>
        </View>

        <View style={styles.hoursCard}>
          <Text style={styles.hoursLabel}>OPENING HOURS</Text>
          <Text style={styles.hoursValue}>Open daily 11:00-23:00</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/book-a-table')}
          style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed]}>
          <Text style={styles.secondaryButtonText}>Book a table</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate('/(tabs)/menu')}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
          <Text style={styles.buttonText}>View menu</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FAF6EF',
  },
  content: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 32,
  },
  eyebrow: {
    color: '#8A4D31',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  title: {
    color: '#2D241E',
    fontSize: 36,
    fontWeight: '700',
    lineHeight: 42,
    marginTop: 10,
  },
  intro: {
    color: '#62564E',
    fontSize: 17,
    lineHeight: 25,
    marginTop: 8,
  },
  photoPlaceholder: {
    height: 230,
    marginTop: 26,
    padding: 12,
    borderRadius: 22,
    backgroundColor: '#8A4D31',
    justifyContent: 'center',
  },
  photoFrame: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E9C99F',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoInitials: {
    color: '#F7E8D2',
    fontSize: 58,
    fontWeight: '700',
    letterSpacing: 7,
  },
  photoCaption: {
    color: '#F7E8D2',
    fontSize: 13,
    marginTop: 4,
  },
  hoursCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#E9DED0',
  },
  hoursLabel: {
    color: '#8A4D31',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  hoursValue: {
    color: '#2D241E',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 7,
  },
  button: {
    minHeight: 56,
    borderRadius: 14,
    backgroundColor: '#8A4D31',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  buttonPressed: {
    opacity: 0.82,
  },
  secondaryButton: {
    minHeight: 56,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#8A4D31',
    backgroundColor: '#FAF6EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  secondaryButtonText: {
    color: '#713D27',
    fontSize: 18,
    fontWeight: '700',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
