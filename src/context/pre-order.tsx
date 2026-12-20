import { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react';
import { MenuItem } from '@/data/menu';

export type SelectedOrderItem = { menuItem: MenuItem; quantity: number };
export type BookingDetails = {
  date: string;
  time: string;
  guests: string;
  name: string;
  phone: string;
};
export type PreparedBookingDetails = {
  booking: BookingDetails;
  items: SelectedOrderItem[];
  total: number;
  kitchenStartTime: string | null;
};

type PreOrderContextValue = {
  items: SelectedOrderItem[];
  booking: BookingDetails | null;
  preparedBooking: PreparedBookingDetails | null;
  addItem: (menuItem: MenuItem, quantity: number) => void;
  setQuantity: (menuItemId: string, quantity: number) => void;
  setBooking: (booking: BookingDetails) => void;
  prepareBooking: (details: PreparedBookingDetails) => void;
};

const PreOrderContext = createContext<PreOrderContextValue | null>(null);

export function PreOrderProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useState<SelectedOrderItem[]>([]);
  const [booking, setBookingState] = useState<BookingDetails | null>(null);
  const [preparedBooking, setPreparedBooking] = useState<PreparedBookingDetails | null>(null);
  const value = useMemo(() => ({
    items,
    booking,
    preparedBooking,
    addItem: (menuItem: MenuItem, quantity: number) => {
      setItems((current) => {
        const existing = current.find((item) => item.menuItem.id === menuItem.id);
        if (existing) {
          return current.map((item) => item.menuItem.id === menuItem.id
            ? { ...item, quantity: item.quantity + quantity }
            : item);
        }
        return [...current, { menuItem, quantity }];
      });
      setPreparedBooking(null);
    },
    setQuantity: (menuItemId: string, quantity: number) => {
      if (!Number.isInteger(quantity) || quantity < 1) return;
      setItems((current) => current.map((item) => item.menuItem.id === menuItemId
        ? { ...item, quantity }
        : item));
      setPreparedBooking(null);
    },
    setBooking: (details: BookingDetails) => {
      setBookingState(details);
      setPreparedBooking(null);
    },
    prepareBooking: (details: PreparedBookingDetails) => setPreparedBooking(details),
  }), [items, booking, preparedBooking]);

  return <PreOrderContext.Provider value={value}>{children}</PreOrderContext.Provider>;
}

export function usePreOrder() {
  const context = useContext(PreOrderContext);
  if (!context) throw new Error('usePreOrder must be used inside PreOrderProvider');
  return context;
}
