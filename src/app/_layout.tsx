import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';
import { PreOrderProvider } from '@/context/pre-order';
import { BookingsProvider } from '@/context/bookings';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <BookingsProvider>
        <PreOrderProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="book-a-table" />
            <Stack.Screen name="pre-order" />
            <Stack.Screen name="booking-confirmation" />
            <Stack.Screen name="dish-details/[id]" />
          </Stack>
        </PreOrderProvider>
      </BookingsProvider>
    </ThemeProvider>
  );
}
