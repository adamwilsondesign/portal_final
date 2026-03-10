export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  amount: number;
  category: string;
  accountNumber?: string;
  referenceId?: string;
  dueDate?: string;
}

export interface CartItem extends ServiceItem {
  convenienceFee: number;
}

export interface Transaction {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'completed' | 'pending' | 'failed';
  transactionId: string;
  municipalSyncStatus: 'synced' | 'pending' | 'failed';
}

export interface User {
  name: string;
  email: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  accountId: string;
  phone: string;
}
