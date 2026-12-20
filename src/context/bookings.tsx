import { createContext, PropsWithChildren, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Booking } from '@/types/booking';
import { cancelBooking as saveCancellation, createBooking, getBookings } from '@/data/bookings';

type BookingInput = Omit<Booking, 'id' | 'confirmationNumber'>;

type BookingsContextValue = {
  bookings: Booking[];
  loading: boolean;
  error: string | null;
  addBooking: (booking: BookingInput) => Promise<Booking>;
  cancel: (id: string) => Promise<void>;
};

const BookingsContext = createContext<BookingsContextValue | null>(null);

export function BookingsProvider({ children }: PropsWithChildren) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      setBookings(await getBookings());
      setError(null);
    } catch {
      setError('Bookings could not be loaded. Check your device storage and try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void reload(); }, [reload]);

  const value = useMemo<BookingsContextValue>(() => ({
    bookings,
    loading,
    error,
    addBooking: async (booking) => {
      const saved = await createBooking(booking);
      setBookings((current) => [saved, ...current]);
      setError(null);
      return saved;
    },
    cancel: async (id) => {
      const updated = await saveCancellation(id);
      setBookings(updated);
      setError(null);
    },
  }), [bookings, loading, error]);

  return <BookingsContext.Provider value={value}>{children}</BookingsContext.Provider>;
}

export function useBookings() {
  const context = useContext(BookingsContext);
  if (!context) throw new Error('useBookings must be used inside BookingsProvider');
  return context;
}
