import { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react';
import { MenuItem } from '@/data/menu';

export type SelectedOrderItem = { menuItem: MenuItem; quantity: number };

type PreOrderContextValue = {
  items: SelectedOrderItem[];
  addItem: (menuItem: MenuItem, quantity: number) => void;
};

const PreOrderContext = createContext<PreOrderContextValue | null>(null);

export function PreOrderProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useState<SelectedOrderItem[]>([]);
  const value = useMemo(() => ({
    items,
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
    },
  }), [items]);

  return <PreOrderContext.Provider value={value}>{children}</PreOrderContext.Provider>;
}

export function usePreOrder() {
  const context = useContext(PreOrderContext);
  if (!context) throw new Error('usePreOrder must be used inside PreOrderProvider');
  return context;
}
