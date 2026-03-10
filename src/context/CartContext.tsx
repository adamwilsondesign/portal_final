import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { ServiceItem, CartItem, Transaction } from '../types';

interface CartContextType {
  items: CartItem[];
  addItem: (item: ServiceItem) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  subtotal: number;
  convenienceFeeTotal: number;
  tax: number;
  total: number;
  isInCart: (id: string) => boolean;
  completedTransaction: Transaction | null;
  setCompletedTransaction: (t: Transaction | null) => void;
  transactions: Transaction[];
  addTransaction: (t: Transaction) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function calculateConvenienceFee(item: ServiceItem): number {
  if (item.category === 'Property Tax') {
    return item.amount * 0.02;
  }
  return 0;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [completedTransaction, setCompletedTransaction] = useState<Transaction | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const addItem = (item: ServiceItem) => {
    if (items.find((i) => i.id === item.id)) return;
    setItems((prev) => [
      ...prev,
      { ...item, convenienceFee: calculateConvenienceFee(item) },
    ]);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => setItems([]);

  const isInCart = (id: string) => items.some((i) => i.id === id);

  const subtotal = items.reduce((sum, i) => sum + i.amount, 0);
  const convenienceFeeTotal = items.reduce((sum, i) => sum + i.convenienceFee, 0);
  const tax = 0;
  const total = subtotal + convenienceFeeTotal + tax;

  const addTransaction = (t: Transaction) => {
    setTransactions((prev) => [t, ...prev]);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        clearCart,
        subtotal,
        convenienceFeeTotal,
        tax,
        total,
        isInCart,
        completedTransaction,
        setCompletedTransaction,
        transactions,
        addTransaction,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
