import type { MenuItem } from '@/data/menu';

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export type Customer = {
  name: string;
  phone: string;
};

export type Table = {
  number: number;
  seats: number;
  isFree: (date: string, time: string) => boolean;
};

export type OrderItem = {
  quantity: number;
  menuItem: MenuItem;
};

export type PreOrder = {
  created: string;
  items: OrderItem[];
  total: number;
  kitchenStartTime: string | null;
};

export type Booking = {
  id: string;
  date: string;
  time: string;
  guests: number;
  status: BookingStatus;
  customer: Customer;
  confirmationNumber: string;
  preOrder?: PreOrder;
};
