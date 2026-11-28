export type TabId = 'dashboard' | 'sales' | 'inventory-stock' | 'khata-ledger';

export type LanguageCode = 'en' | 'kn' | 'hi';

export interface StoreProfile {
  phone: string;
  storeName: string;
  address: string;
  photoUrl?: string;
}

export type CategoryId =
  | 'all'
  | 'low-stock'
  | 'stockout'
  | 'Grains & Atta'
  | 'Edible Oils'
  | 'Spices & Masalas'
  | 'Dairy & Snacks';

export interface StockLogEntry {
  id: string;
  timestamp: string;
  delta: number;
  resultingStock: number;
  reason: string;
  actor: string;
}

export interface Product {
  id: string;
  name: string;
  packSize: string;
  category: Exclude<CategoryId, 'all' | 'low-stock' | 'stockout'>;
  categoryLabel: string;
  barcode: string;
  supplier: string;
  supplierPhone: string;
  imageUrl: string;
  stock: number;
  unitLabel: string;
  unitSingular: string;
  minThreshold: number;
  maxCapacity: number;
  buyPrice: number;
  sellPrice: number;
  suggestedReorderQty: number;
  customerRequestsToday?: number;
  logs: StockLogEntry[];
}

export interface SaleLineItem {
  productId: string;
  name: string;
  qty: number;
  unitPrice: number;
  buyPrice: number;
}

export interface SaleInvoice {
  id: string;
  invoiceNumber: string;
  timestamp: string;
  customerName: string;
  paymentMode: 'UPI' | 'Cash' | 'Khata';
  items: SaleLineItem[];
  totalAmount: number;
  totalProfit: number;
}

export interface KhataTransaction {
  id: string;
  date: string;
  type: 'credit' | 'payment';
  amount: number;
  note: string;
}

export interface KhataCustomer {
  id: string;
  name: string;
  phone: string;
  area: string;
  balance: number; // positive = customer owes store
  lastActivity: string;
  transactions: KhataTransaction[];
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  createdAt: string;
  supplier: string;
  items: { productId: string; name: string; qty: number; unitCost: number }[];
  totalCost: number;
  status: 'Dispatched' | 'Received';
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  severity: 'error' | 'warning' | 'info';
  read: boolean;
  productId?: string;
}
