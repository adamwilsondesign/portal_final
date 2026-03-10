// === ENTITY BRANDING ===
export type EntityId = 'mykingston' | 'utilities' | 'provincial-offences';

export interface SSOProvider {
  id: string;
  name: string;
  protocol: 'OIDC' | 'SAML';
  bgColor: string;
  textColor: string;
}

export interface FeeRule {
  category: string;
  feeType: 'percentage' | 'flat';
  feeValue: number;
  label: string;
}

export interface EntityBranding {
  id: EntityId;
  name: string;
  tagline: string;
  description: string;
  primaryColor: string;
  headerBg: string;
  accentColor: string;
  ssoProviders: SSOProvider[];
  feeRules: FeeRule[];
}

// === LINKED ACCOUNTS ===
export interface LinkedAccount {
  system: string;
  accountId: string;
  linkedDate: string;
  status: 'active' | 'inactive';
}

// === SERVICE ITEM (extended) ===
export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  amount: number;
  category: string;
  accountNumber?: string;
  referenceId?: string;
  dueDate?: string;
  sourceSystem?: string;
  sourceEntity?: EntityId;
}

export interface CartItem extends ServiceItem {
  convenienceFee: number;
}

// === PAYMENT AUTHORIZATION ===
export type AuthorizationStatus = 'pending' | 'authorized' | 'declined' | 'settled' | 'failed';

export interface PaymentAuthorization {
  authCode: string;
  status: AuthorizationStatus;
  timestamp: string;
  processorRef: string;
  cardLast4: string;
  cardBrand: string;
}

export interface ThirdPartyUpdate {
  system: string;
  status: 'success' | 'pending' | 'failed';
  timestamp?: string;
  retryCount?: number;
  errorMessage?: string;
}

// === TRANSACTION (extended) ===
export interface Transaction {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'completed' | 'pending' | 'failed';
  transactionId: string;
  municipalSyncStatus: 'synced' | 'pending' | 'failed';
  authorization?: PaymentAuthorization;
  thirdPartyUpdates?: ThirdPartyUpdate[];
  settlementStatus?: 'pending' | 'settled' | 'deposited';
  d365Status?: 'pending' | 'posted' | 'failed';
  d365JournalEntry?: string;
  sourceEntity?: EntityId;
}

// === USER (extended) ===
export interface User {
  name: string;
  email: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  accountId: string;
  phone: string;
  posId?: string;
  linkedAccounts?: LinkedAccount[];
}

// === RECONCILIATION ===
export interface SettlementBatch {
  id: string;
  date: string;
  processorBatchId: string;
  transactionCount: number;
  grossAmount: number;
  fees: number;
  netAmount: number;
  status: 'pending' | 'settled' | 'deposited' | 'reconciled';
  bankDepositRef?: string;
}

export interface ReconciliationEntry {
  id: string;
  date: string;
  source: 'processor' | 'pos' | 'online' | 'd365' | 'bank';
  amount: number;
  reference: string;
  matched: boolean;
  matchedWith?: string;
  discrepancy?: number;
}

export interface GLAccountMapping {
  revenueType: string;
  glAccount: string;
  glDescription: string;
  department: string;
  entity: EntityId;
}

export interface AuditTrailStep {
  step: number;
  label: string;
  system: string;
  reference: string;
  amount: number;
  timestamp: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface ExceptionItem {
  id: string;
  type: 'failed_update' | 'amount_mismatch' | 'pending_settlement' | 'chargeback';
  severity: 'critical' | 'warning' | 'info';
  description: string;
  transactionId: string;
  amount: number;
  createdAt: string;
  status: 'open' | 'in_progress' | 'resolved';
  assignedTo?: string;
  resolution?: string;
}
