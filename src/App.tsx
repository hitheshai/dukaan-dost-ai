/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { DashboardView } from './components/DashboardView';
import { Header } from './components/Header';
import {
  AutoOrderModal,
  BarcodeModal,
  NewItemModal,
  NotificationsModal,
  ProfileModal,
  RestockModal,
  ScanBillModal,
  StockLogModal,
  SupplierContactModal,
} from './components/InventoryModals';
import { InventoryView } from './components/InventoryView';
import { KhataView } from './components/KhataView';
import { LoginView } from './components/LoginView';
import { SalesView } from './components/SalesView';
import { VoiceAIModal } from './components/VoiceAIModal';
import {
  INITIAL_KHATA_CUSTOMERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PRODUCTS,
  INITIAL_SALES,
} from './data/initialData';
import {
  AppNotification,
  KhataCustomer,
  LanguageCode,
  Product,
  PurchaseOrder,
  SaleInvoice,
  StoreProfile,
  TabId,
} from './types';

const STORAGE_KEY = 'dukaan_dost_state_v1';

interface PersistedState {
  storeProfile: StoreProfile | null;
  products: Product[];
  sales: SaleInvoice[];
  khataCustomers: KhataCustomer[];
  purchaseOrders: PurchaseOrder[];
  notifications: AppNotification[];
  language: LanguageCode;
  gstSynced: boolean;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (Array.isArray(parsed.products) && parsed.products.length > 0) {
        return {
          storeProfile:
            parsed.storeProfile &&
            parsed.storeProfile.phone &&
            parsed.storeProfile.storeName &&
            parsed.storeProfile.address
              ? parsed.storeProfile
              : null,
          products: parsed.products,
          sales: Array.isArray(parsed.sales) ? parsed.sales : INITIAL_SALES,
          khataCustomers: Array.isArray(parsed.khataCustomers)
            ? parsed.khataCustomers
            : INITIAL_KHATA_CUSTOMERS,
          purchaseOrders: Array.isArray(parsed.purchaseOrders) ? parsed.purchaseOrders : [],
          notifications: Array.isArray(parsed.notifications)
            ? parsed.notifications
            : INITIAL_NOTIFICATIONS,
          language: parsed.language || 'en',
          gstSynced: typeof parsed.gstSynced === 'boolean' ? parsed.gstSynced : true,
        };
      }
    }
  } catch {
    // fallback to defaults
  }

  return {
    storeProfile: null,
    products: INITIAL_PRODUCTS,
    sales: INITIAL_SALES,
    khataCustomers: INITIAL_KHATA_CUSTOMERS,
    purchaseOrders: [],
    notifications: INITIAL_NOTIFICATIONS,
    language: 'en',
    gstSynced: true,
  };
}

export default function App() {
  const [initial] = useState<PersistedState>(() => loadInitialState());

  const [storeProfile, setStoreProfile] = useState<StoreProfile | null>(initial.storeProfile);
  const [activeTab, setActiveTab] = useState<TabId>('inventory-stock');
  const [language, setLanguage] = useState<LanguageCode>(initial.language);
  const [gstSynced, setGstSynced] = useState<boolean>(initial.gstSynced);
  const [products, setProducts] = useState<Product[]>(initial.products);
  const [sales, setSales] = useState<SaleInvoice[]>(initial.sales);
  const [khataCustomers, setKhataCustomers] = useState<KhataCustomer[]>(initial.khataCustomers);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(initial.purchaseOrders);
  const [notifications, setNotifications] = useState<AppNotification[]>(initial.notifications);

  // Modals state
  const [showVoiceAI, setShowVoiceAI] = useState(false);
  const [showScanBill, setShowScanBill] = useState(false);
  const [showNewItem, setShowNewItem] = useState(false);
  const [autoOrderState, setAutoOrderState] = useState<{ open: boolean; productId?: string }>({
    open: false,
  });
  const [restockProductId, setRestockProductId] = useState<string | null>(null);
  const [stockLogProductId, setStockLogProductId] = useState<string | null>(null);
  const [supplierProductId, setSupplierProductId] = useState<string | null>(null);
  const [showBarcode, setShowBarcode] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        storeProfile,
        products,
        sales,
        khataCustomers,
        purchaseOrders,
        notifications,
        language,
        gstSynced,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota errors
    }
  }, [storeProfile, products, sales, khataCustomers, purchaseOrders, notifications, language, gstSynced]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const nowTimeLabel = () => {
    const d = new Date();
    return `Today, ${d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`;
  };

  const handleAdjustStock = (productId: string, delta: number, reason = 'Quick Stock Update') => {
    if (delta === 0) return;
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const nextStock = Math.max(0, p.stock + delta);
        const actualDelta = nextStock - p.stock;
        if (actualDelta === 0) return p;
        return {
          ...p,
          stock: nextStock,
          logs: [
            {
              id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              timestamp: nowTimeLabel(),
              delta: actualDelta,
              resultingStock: nextStock,
              reason,
              actor: 'Store Owner',
            },
            ...p.logs,
          ],
        };
      })
    );
  };

  const handleAddProduct = (newProd: Omit<Product, 'id' | 'logs'>) => {
    const created: Product = {
      ...newProd,
      id: `sku-${Date.now()}`,
      logs: [
        {
          id: `log-${Date.now()}`,
          timestamp: nowTimeLabel(),
          delta: newProd.stock,
          resultingStock: newProd.stock,
          reason: 'Opening Catalog Entry',
          actor: 'Store Owner',
        },
      ],
    };
    setProducts((prev) => [created, ...prev]);
    showToast(`Added "${created.name}" to inventory`);
  };

  const handleApplyBillRestock = (
    updates: { productId: string; qty: number }[],
    invoiceRef: string
  ) => {
    setProducts((prev) =>
      prev.map((p) => {
        const match = updates.find((u) => u.productId === p.id);
        if (!match) return p;
        const nextStock = p.stock + match.qty;
        return {
          ...p,
          stock: nextStock,
          logs: [
            {
              id: `log-${Date.now()}-${p.id}`,
              timestamp: nowTimeLabel(),
              delta: match.qty,
              resultingStock: nextStock,
              reason: `OCR Import: ${invoiceRef}`,
              actor: 'Bill Scanner AI',
            },
            ...p.logs,
          ],
        };
      })
    );
    showToast(`Synced ${updates.length} SKUs from ${invoiceRef}`);
  };

  const handleConfirmAutoOrder = (
    items: { productId: string; qty: number }[],
    receiveNow: boolean
  ) => {
    if (items.length === 0) return;
    const poItems = items
      .map((item) => {
        const prod = products.find((p) => p.id === item.productId);
        if (!prod) return null;
        return {
          productId: prod.id,
          name: prod.name,
          qty: item.qty,
          unitCost: prod.buyPrice,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const poNumber = `PO-${Math.floor(1000 + Math.random() * 9000)}`;
    const totalCost = poItems.reduce((sum, i) => sum + i.qty * i.unitCost, 0);

    const newPO: PurchaseOrder = {
      id: `po-${Date.now()}`,
      poNumber,
      createdAt: nowTimeLabel(),
      supplier: poItems.length === 1 ? products.find((p) => p.id === poItems[0].productId)?.supplier || 'Supplier' : 'Multi-Supplier Hub',
      items: poItems,
      totalCost,
      status: receiveNow ? 'Received' : 'Dispatched',
    };

    setPurchaseOrders((prev) => [newPO, ...prev]);

    if (receiveNow) {
      setProducts((prev) =>
        prev.map((p) => {
          const line = poItems.find((i) => i.productId === p.id);
          if (!line) return p;
          const nextStock = p.stock + line.qty;
          return {
            ...p,
            stock: nextStock,
            logs: [
              {
                id: `log-${Date.now()}-${p.id}`,
                timestamp: nowTimeLabel(),
                delta: line.qty,
                resultingStock: nextStock,
                reason: `Received ${poNumber}`,
                actor: 'Auto Reorder',
              },
              ...p.logs,
            ],
          };
        })
      );
      showToast(`${poNumber} received! Stock updated across ${poItems.length} SKU(s).`);
    } else {
      showToast(`${poNumber} dispatched to supplier (₹${totalCost.toLocaleString('en-IN')}).`);
    }
  };

  const handleCompleteSale = (payload: {
    items: { productId: string; qty: number }[];
    paymentMode: 'UPI' | 'Cash' | 'Khata';
    customerName: string;
    khataCustomerId?: string;
  }) => {
    const invoiceNumber = `INV-${413 + sales.length}`;
    const lineItems = payload.items
      .map((entry) => {
        const prod = products.find((p) => p.id === entry.productId);
        if (!prod) return null;
        return {
          productId: prod.id,
          name: prod.name,
          qty: entry.qty,
          unitPrice: prod.sellPrice,
          buyPrice: prod.buyPrice,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const totalAmount = lineItems.reduce((sum, i) => sum + i.qty * i.unitPrice, 0);
    const totalProfit = lineItems.reduce((sum, i) => sum + i.qty * (i.unitPrice - i.buyPrice), 0);

    const newInvoice: SaleInvoice = {
      id: `sale-${Date.now()}`,
      invoiceNumber,
      timestamp: nowTimeLabel(),
      customerName: payload.customerName,
      paymentMode: payload.paymentMode,
      items: lineItems,
      totalAmount,
      totalProfit,
    };

    setSales((prev) => [newInvoice, ...prev]);

    // Deduct stock
    setProducts((prev) =>
      prev.map((p) => {
        const sold = lineItems.find((i) => i.productId === p.id);
        if (!sold) return p;
        const nextStock = Math.max(0, p.stock - sold.qty);
        return {
          ...p,
          stock: nextStock,
          logs: [
            {
              id: `log-${Date.now()}-${p.id}`,
              timestamp: nowTimeLabel(),
              delta: -sold.qty,
              resultingStock: nextStock,
              reason: `Counter Sale (${invoiceNumber})`,
              actor: payload.customerName,
            },
            ...p.logs,
          ],
        };
      })
    );

    if (payload.paymentMode === 'Khata' && payload.khataCustomerId) {
      handleRecordKhataTransaction(
        payload.khataCustomerId,
        'credit',
        totalAmount,
        `POS Bill (${invoiceNumber})`
      );
    }

    showToast(`${invoiceNumber} billed for ₹${totalAmount.toLocaleString('en-IN')}`);
  };

  const handleRecordKhataTransaction = (
    customerId: string,
    type: 'credit' | 'payment',
    amount: number,
    note: string
  ) => {
    setKhataCustomers((prev) =>
      prev.map((c) => {
        if (c.id !== customerId) return c;
        const nextBalance =
          type === 'credit' ? c.balance + amount : Math.max(0, c.balance - amount);
        return {
          ...c,
          balance: nextBalance,
          lastActivity: nowTimeLabel(),
          transactions: [
            {
              id: `kt-${Date.now()}`,
              date: nowTimeLabel(),
              type,
              amount,
              note,
            },
            ...c.transactions,
          ],
        };
      })
    );
    showToast(
      `Khata ${type === 'payment' ? 'payment' : 'credit'} of ₹${amount.toLocaleString('en-IN')} saved`
    );
  };

  const handleAddKhataCustomer = (payload: {
    name: string;
    phone: string;
    area: string;
    openingBalance: number;
  }) => {
    const created: KhataCustomer = {
      id: `khata-${Date.now()}`,
      name: payload.name,
      phone: payload.phone,
      area: payload.area,
      balance: payload.openingBalance,
      lastActivity: 'Just now',
      transactions:
        payload.openingBalance > 0
          ? [
              {
                id: `kt-${Date.now()}`,
                date: nowTimeLabel(),
                type: 'credit',
                amount: payload.openingBalance,
                note: 'Opening Balance',
              },
            ]
          : [],
    };
    setKhataCustomers((prev) => [created, ...prev]);
    showToast(`Added ${created.name} to Khata`);
  };

  const handleResetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProducts(INITIAL_PRODUCTS);
    setSales(INITIAL_SALES);
    setKhataCustomers(INITIAL_KHATA_CUSTOMERS);
    setPurchaseOrders([]);
    setNotifications(INITIAL_NOTIFICATIONS);
    setLanguage('en');
    setGstSynced(true);
    showToast('Demo store data restored');
  };

  const unreadNotifications = notifications.filter((n) => !n.read).length;
  const lowAndEmptyCount = products.filter((p) => p.stock <= p.minThreshold).length;

  const restockProduct = products.find((p) => p.id === restockProductId) || null;
  const stockLogProduct = products.find((p) => p.id === stockLogProductId) || null;
  const supplierProduct = products.find((p) => p.id === supplierProductId) || null;

  if (!storeProfile) {
    return (
      <LoginView
        language={language}
        onChangeLanguage={setLanguage}
        onLogin={(profile) => {
          setStoreProfile(profile);
          setActiveTab('inventory-stock');
          showToast(`Welcome to ${profile.storeName}`);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <Header
        language={language}
        onChangeLanguage={setLanguage}
        activeTab={activeTab}
        storeProfile={storeProfile}
        unreadNotifications={unreadNotifications}
        onOpenNotifications={() => setShowNotifications(true)}
        onOpenProfile={() => setShowProfile(true)}
      />

      <main className="flex-1 w-full pt-22 pb-24">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          {activeTab === 'inventory-stock' && (
            <InventoryView
              products={products}
              language={language}
              gstSynced={gstSynced}
              onAdjustStock={handleAdjustStock}
              onOpenScanBill={() => setShowScanBill(true)}
              onOpenNewItem={() => setShowNewItem(true)}
              onOpenAutoOrder={(productId) => setAutoOrderState({ open: true, productId })}
              onOpenRestock={(productId) => setRestockProductId(productId)}
              onOpenStockLog={(productId) => setStockLogProductId(productId)}
              onOpenSupplier={(productId) => setSupplierProductId(productId)}
              onOpenBarcode={() => setShowBarcode(true)}
            />
          )}

          {activeTab === 'dashboard' && (
            <DashboardView
              storeName={storeProfile.storeName}
              products={products}
              sales={sales}
              khataCustomers={khataCustomers}
              purchaseOrders={purchaseOrders}
              onNavigateTab={setActiveTab}
              onOpenScanBill={() => setShowScanBill(true)}
              onOpenAutoOrder={(productId) => setAutoOrderState({ open: true, productId })}
              onOpenVoiceAI={() => setShowVoiceAI(true)}
            />
          )}

          {activeTab === 'sales' && (
            <SalesView
              products={products}
              sales={sales}
              khataCustomers={khataCustomers}
              onCompleteSale={handleCompleteSale}
            />
          )}

          {activeTab === 'khata-ledger' && (
            <KhataView
              customers={khataCustomers}
              onRecordTransaction={handleRecordKhataTransaction}
              onAddCustomer={handleAddKhataCustomer}
            />
          )}
        </div>
      </main>

      {/* Floating Toast Confirmation */}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-primary-container text-on-primary text-[12px] font-semibold shadow-xl flex items-center gap-2 max-w-[90vw]">
          <span className="material-symbols-outlined text-[18px] text-secondary-fixed">
            check_circle
          </span>
          <span className="truncate">{toastMessage}</span>
        </div>
      )}

      <BottomNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenVoiceAI={() => setShowVoiceAI(true)}
        language={language}
        lowStockCount={lowAndEmptyCount}
      />

      {/* Interactive Modals */}
      <VoiceAIModal
        isOpen={showVoiceAI}
        onClose={() => setShowVoiceAI(false)}
        products={products}
        khataCustomers={khataCustomers}
        onAdjustStock={handleAdjustStock}
        onRecordKhata={handleRecordKhataTransaction}
      />

      <ScanBillModal
        isOpen={showScanBill}
        onClose={() => setShowScanBill(false)}
        products={products}
        onApplyBillRestock={handleApplyBillRestock}
      />

      <NewItemModal
        isOpen={showNewItem}
        onClose={() => setShowNewItem(false)}
        onAddProduct={handleAddProduct}
      />

      <AutoOrderModal
        key={autoOrderState.productId || 'bulk'}
        isOpen={autoOrderState.open}
        onClose={() => setAutoOrderState({ open: false })}
        products={products}
        focusProductId={autoOrderState.productId}
        onConfirmOrder={handleConfirmAutoOrder}
      />

      <RestockModal
        product={restockProduct}
        onClose={() => setRestockProductId(null)}
        onConfirm={(id, qty, note) => {
          handleAdjustStock(id, qty, note);
          showToast(`Added +${qty} units to shelf`);
        }}
      />

      <StockLogModal product={stockLogProduct} onClose={() => setStockLogProductId(null)} />

      <SupplierContactModal
        product={supplierProduct}
        storeProfile={storeProfile}
        onClose={() => setSupplierProductId(null)}
      />

      <BarcodeModal
        isOpen={showBarcode}
        onClose={() => setShowBarcode(false)}
        products={products}
        onAdjustStock={handleAdjustStock}
      />

      <NotificationsModal
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        notifications={notifications}
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
        }
        onJumpToInventory={() => setActiveTab('inventory-stock')}
      />

      <ProfileModal
        isOpen={showProfile}
        onClose={() => setShowProfile(false)}
        storeProfile={storeProfile}
        gstSynced={gstSynced}
        onToggleGstSync={() => setGstSynced((v) => !v)}
        onUpdatePhoto={(photoUrl) => {
          setStoreProfile((prev) => (prev ? { ...prev, photoUrl } : prev));
          showToast(photoUrl ? 'Profile photo updated' : 'Profile photo reset');
        }}
        onResetDemoData={handleResetDemoData}
        onSignOut={() => setStoreProfile(null)}
      />
    </div>
  );
}
