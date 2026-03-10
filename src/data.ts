import type { ServiceItem, Transaction, User } from './types';

export const currentUser: User = {
  name: 'David Chen',
  email: 'david.chen@email.com',
  address: '125 Princess St',
  city: 'Kingston',
  province: 'ON',
  postalCode: 'K7L 1A1',
  accountId: 'KNG-2024-08291',
  phone: '(613) 555-0142',
};

export const outstandingBalances: ServiceItem[] = [
  {
    id: 'prop-tax-2024',
    name: 'Property Tax Balance',
    description: '2024 Q4 Property Tax — 125 Princess St, Kingston',
    amount: 900.0,
    category: 'Property Tax',
    accountNumber: 'PT-1012-4829',
    referenceId: '448291',
    dueDate: '2025-03-31',
  },
  {
    id: 'parking-83921',
    name: 'Parking Ticket',
    description: 'Parking Violation #83921 — Princess St & Clergy St, Nov 15 2024',
    amount: 75.0,
    category: 'Parking',
    accountNumber: 'PK-83921',
    referenceId: '83921',
    dueDate: '2025-02-10',
  },
  {
    id: 'transit-2024',
    name: 'Transit Pass Renewal',
    description: 'Kingston Transit — Monthly Pass, January 2025',
    amount: 45.0,
    category: 'Transit',
    accountNumber: 'TR-2025-0101',
    referenceId: 'ABC123',
    dueDate: '2025-02-01',
  },
  {
    id: 'parks-invoice',
    name: 'Parks & Recreation Invoice',
    description: 'Youth Hockey Registration — Memorial Centre, Winter 2025',
    amount: 120.0,
    category: 'Parks & Recreation',
    accountNumber: 'PR-INV-7742',
    referenceId: 'INV-7742',
    dueDate: '2025-02-15',
  },
];

export const paymentHistory: Transaction[] = [
  {
    id: 'txn-001',
    date: '2025-01-10',
    items: [
      {
        id: 'parking-prev-2',
        name: 'Parking Ticket Payment',
        description: 'Parking Violation #71204 — Brock St',
        amount: 75.0,
        category: 'Parking',
        convenienceFee: 0,
      },
    ],
    total: 75.0,
    status: 'completed',
    transactionId: 'TXN-KNG-20250110-1053',
    municipalSyncStatus: 'synced',
  },
  {
    id: 'txn-002',
    date: '2024-12-15',
    items: [
      {
        id: 'prop-tax-q3',
        name: 'Property Tax Payment',
        description: '2024 Q3 Property Tax — 125 Princess St',
        amount: 900.0,
        category: 'Property Tax',
        convenienceFee: 18.0,
      },
    ],
    total: 918.0,
    status: 'completed',
    transactionId: 'TXN-KNG-20241215-4829',
    municipalSyncStatus: 'synced',
  },
  {
    id: 'txn-003',
    date: '2024-12-01',
    items: [
      {
        id: 'transit-prev',
        name: 'Transit Pass Renewal',
        description: 'Kingston Transit — Monthly Pass, December 2024',
        amount: 45.0,
        category: 'Transit',
        convenienceFee: 0,
      },
    ],
    total: 45.0,
    status: 'completed',
    transactionId: 'TXN-KNG-20241201-3311',
    municipalSyncStatus: 'synced',
  },
  {
    id: 'txn-004',
    date: '2024-11-05',
    items: [
      {
        id: 'parks-prev',
        name: 'Parks & Recreation Invoice',
        description: 'Fall Swimming Lessons — Artillery Park Aquatic Centre',
        amount: 85.0,
        category: 'Parks & Recreation',
        convenienceFee: 0,
      },
    ],
    total: 85.0,
    status: 'completed',
    transactionId: 'TXN-KNG-20241105-6620',
    municipalSyncStatus: 'synced',
  },
  {
    id: 'txn-005',
    date: '2024-09-15',
    items: [
      {
        id: 'prop-tax-q2',
        name: 'Property Tax Payment',
        description: '2024 Q2 Property Tax — 125 Princess St',
        amount: 900.0,
        category: 'Property Tax',
        convenienceFee: 18.0,
      },
    ],
    total: 918.0,
    status: 'completed',
    transactionId: 'TXN-KNG-20240915-4829',
    municipalSyncStatus: 'synced',
  },
];
