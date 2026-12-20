import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Booking, BookingStatus } from '@/types/booking';

const BOOKINGS_KEY = 'silk-road-kitchen:bookings';

function isBookingStatus(value: unknown): value is BookingStatus {
  return value === 'requested' || value === 'confirmed' || value === 'cancelled';
}

function isBooking(value: unknown): value is Booking {
  if (!value || typeof value !== 'object') return false;
  const booking = value as Partial<Booking>;
  if (typeof booking.id !== 'string' || typeof booking.date !== 'string'
    || typeof booking.time !== 'string' || typeof booking.guests !== 'number'
    || !Number.isInteger(booking.guests) || !isBookingStatus(booking.status)
    || typeof booking.confirmationNumber !== 'string' || !booking.customer
    || typeof booking.customer.name !== 'string' || typeof booking.customer.phone !== 'string') return false;
  if (!booking.preOrder) return true;
  return typeof booking.preOrder.created === 'string'
    && typeof booking.preOrder.total === 'number'
    && (typeof booking.preOrder.kitchenStartTime === 'string' || booking.preOrder.kitchenStartTime === null)
    && Array.isArray(booking.preOrder.items)
    && booking.preOrder.items.every((item) => Number.isInteger(item.quantity) && item.quantity > 0
      && Boolean(item.menuItem) && typeof item.menuItem.id === 'string' && typeof item.menuItem.name === 'string'
      && typeof item.menuItem.price === 'number' && typeof item.menuItem.prepMinutes === 'number');
}

export async function getBookings(): Promise<Booking[]> {
  const saved = await AsyncStorage.getItem(BOOKINGS_KEY);
  if (saved === null) return [];
  const parsed: unknown = JSON.parse(saved);
  if (!Array.isArray(parsed) || !parsed.every(isBooking)) {
    throw new Error('Saved booking data could not be read. Your stored bookings were left unchanged.');
  }
  return parsed;
}

async function saveBookings(bookings: Booking[]) {
  await AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
}

function nextConfirmationNumber(bookings: Booking[]) {
  const used = new Set(bookings.map((booking) => booking.confirmationNumber));
  for (let number = 1000; number < 10000; number += 1) {
    if (!used.has(String(number))) return String(number);
  }
  let number = 10000;
  while (used.has(String(number))) number += 1;
  return String(number);
}

export async function createBooking(booking: Omit<Booking, 'id' | 'confirmationNumber'>): Promise<Booking> {
  const bookings = await getBookings();
  const savedBooking: Booking = {
    ...booking,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    confirmationNumber: nextConfirmationNumber(bookings),
  };
  await saveBookings([savedBooking, ...bookings]);
  return savedBooking;
}

export async function cancelBooking(id: string): Promise<Booking[]> {
  const bookings = await getBookings();
  const updated = bookings.map((booking) => booking.id === id && booking.status !== 'cancelled'
    ? { ...booking, status: 'cancelled' as const }
    : booking);
  if (!updated.some((booking) => booking.id === id)) throw new Error('This booking could not be found.');
  await saveBookings(updated);
  return updated;
}
