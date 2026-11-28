import React, { useMemo, useState } from 'react';
import { KhataCustomer, Product, SaleInvoice } from '../types';
import { ProductImage } from './ProductImage';

interface SalesViewProps {
  products: Product[];
  sales: SaleInvoice[];
  khataCustomers: KhataCustomer[];
  onCompleteSale: (payload: {
    items: { productId: string; qty: number }[];
    paymentMode: 'UPI' | 'Cash' | 'Khata';
    customerName: string;
    khataCustomerId?: string;
  }) => void;
}

export const SalesView: React.FC<SalesViewProps> = ({
  products,
  sales,
  khataCustomers,
  onCompleteSale,
}) => {
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [paymentMode, setPaymentMode] = useState<'UPI' | 'Cash' | 'Khata'>('UPI');
  const [customerName, setCustomerName] = useState('Walk-in Customer');
  const [selectedKhataId, setSelectedKhataId] = useState(khataCustomers[0]?.id || '');
  const [justBilled, setJustBilled] = useState<string | null>(null);

  const availableProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.barcode.includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [products, search]);

  const cartEntries = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([productId, qty]) => {
        const product = products.find((p) => p.id === productId);
        return product ? { product, qty } : null;
      })
      .filter((x): x is { product: Product; qty: number } => x !== null);
  }, [cart, products]);

  const cartTotal = cartEntries.reduce((sum, e) => sum + e.product.sellPrice * e.qty, 0);
  const cartCount = cartEntries.reduce((sum, e) => sum + e.qty, 0);

  const updateCartQty = (productId: string, delta: number) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    setCart((prev) => {
      const current = prev[productId] || 0;
      const next = Math.max(0, Math.min(product.stock, current + delta));
      if (next === 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: next };
    });
  };

  const handleCheckout = () => {
    if (cartEntries.length === 0) return;
    const khataCustomer = khataCustomers.find((c) => c.id === selectedKhataId);
    const resolvedName =
      paymentMode === 'Khata' && khataCustomer
        ? khataCustomer.name
        : customerName.trim() || 'Walk-in Customer';

    onCompleteSale({
      items: cartEntries.map((e) => ({ productId: e.product.id, qty: e.qty })),
      paymentMode,
      customerName: resolvedName,
      khataCustomerId: paymentMode === 'Khata' ? selectedKhataId : undefined,
    });

    setCart({});
    setCustomerName('Walk-in Customer');
    setJustBilled(`Bill generated for ₹${cartTotal.toLocaleString('en-IN')} (${paymentMode})`);
    setTimeout(() => setJustBilled(null), 3500);
  };

  return (
    <div className="flex flex-col w-full gap-4 pb-6 pt-2">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container shadow-sm">
            <span className="material-symbols-outlined text-[19px]">point_of_sale</span>
          </div>
          <div>
            <h1 className="text-[16px] font-bold text-on-surface leading-tight">
              Quick POS Billing
            </h1>
            <p className="text-[11px] text-on-surface-variant">
              Auto-deducts shelf inventory & syncs Khata
            </p>
          </div>
        </div>
        <span className="text-[12px] font-bold text-secondary tabular-nums">
          {sales.length} Bills Today
        </span>
      </div>

      {justBilled && (
        <div className="p-3 rounded-xl bg-secondary-container text-on-secondary-container text-[13px] font-bold flex items-center gap-2 shadow-sm">
          <span className="material-symbols-outlined text-[20px]">check_circle</span>
          <span>{justBilled}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Product Tap Catalog */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="flex items-center px-3.5 py-2 rounded-xl bg-surface-container-lowest shadow-sm gap-2 border border-outline-variant/20">
            <span className="material-symbols-outlined text-[20px] text-on-surface-variant">search</span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tap item to add to bill..."
              className="w-full bg-transparent text-[14px] text-on-surface placeholder:text-on-surface-variant outline-none py-1"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {availableProducts.map((p) => {
              const inCart = cart[p.id] || 0;
              const outOfStock = p.stock === 0;
              return (
                <div
                  key={p.id}
                  className={`p-3 rounded-xl bg-surface-container-lowest shadow-sm flex items-center justify-between gap-2.5 ${
                    outOfStock ? 'opacity-60' : ''
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-11 h-11 rounded-lg overflow-hidden bg-surface-container-high flex-shrink-0">
                      <ProductImage product={p} />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[13px] font-semibold text-on-surface truncate">
                        {p.name}
                      </span>
                      <span className="text-[11px] text-on-surface-variant tabular-nums">
                        ₹{p.sellPrice} · {p.stock} {p.unitLabel} left
                      </span>
                    </div>
                  </div>

                  {outOfStock ? (
                    <span className="px-2 py-1 rounded-lg bg-error-container text-on-error-container text-[10px] font-bold">
                      Empty
                    </span>
                  ) : inCart > 0 ? (
                    <div className="inline-flex items-center rounded-lg bg-surface-container-high p-0.5 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => updateCartQty(p.id, -1)}
                        className="w-7 h-7 rounded-md bg-white flex items-center justify-center text-on-surface"
                      >
                        <span className="material-symbols-outlined text-[16px]">remove</span>
                      </button>
                      <span className="px-2.5 text-[13px] font-bold tabular-nums">{inCart}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(p.id, 1)}
                        disabled={inCart >= p.stock}
                        className="w-7 h-7 rounded-md bg-white flex items-center justify-center text-on-surface disabled:opacity-40"
                      >
                        <span className="material-symbols-outlined text-[16px]">add</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => updateCartQty(p.id, 1)}
                      className="min-h-[36px] px-3 py-1.5 rounded-xl bg-secondary-container text-on-secondary-container text-[12px] font-bold active:scale-95 transition-transform flex-shrink-0"
                    >
                      + Add
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Bill & Recent Invoices */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="p-4 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-bold text-on-surface">Current Customer Bill</h2>
              <span className="text-[12px] font-semibold text-secondary tabular-nums">
                {cartCount} items
              </span>
            </div>

            {cartEntries.length === 0 ? (
              <div className="p-5 rounded-xl bg-surface-container-low text-center text-[12px] text-on-surface-variant">
                Tap any product on the left to add items to the counter bill.
              </div>
            ) : (
              <div className="flex flex-col gap-2 max-h-56 overflow-y-auto">
                {cartEntries.map(({ product, qty }) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between p-2 rounded-lg bg-surface-container-low text-[13px]"
                  >
                    <div className="flex flex-col min-w-0 pr-2">
                      <span className="font-semibold text-on-surface truncate">{product.name}</span>
                      <span className="text-[11px] text-on-surface-variant tabular-nums">
                        ₹{product.sellPrice} × {qty}
                      </span>
                    </div>
                    <span className="font-bold text-on-surface tabular-nums">
                      ₹{(product.sellPrice * qty).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Payment Mode */}
            <div className="flex flex-col gap-2 pt-1">
              <span className="text-[11px] font-semibold text-on-surface-variant">Payment Mode</span>
              <div className="grid grid-cols-3 gap-2">
                {(['UPI', 'Cash', 'Khata'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setPaymentMode(mode)}
                    className={`min-h-[38px] rounded-xl text-[12px] font-bold transition-all ${
                      paymentMode === mode
                        ? 'bg-primary-container text-on-primary shadow-sm'
                        : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              {paymentMode === 'Khata' ? (
                <select
                  value={selectedKhataId}
                  onChange={(e) => setSelectedKhataId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low text-[13px] font-medium text-on-surface outline-none border border-outline-variant/40"
                >
                  {khataCustomers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} (Due: ₹{c.balance})
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Customer name (optional)"
                  className="w-full px-3 py-2 rounded-xl bg-surface-container-low text-[13px] text-on-surface outline-none border border-outline-variant/40"
                />
              )}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-outline-variant/30">
              <span className="text-[13px] font-semibold text-on-surface-variant">Bill Total</span>
              <span className="text-[22px] font-extrabold text-on-surface tabular-nums">
                ₹{cartTotal.toLocaleString('en-IN')}
              </span>
            </div>

            <button
              type="button"
              disabled={cartEntries.length === 0}
              onClick={handleCheckout}
              className="w-full min-h-[44px] rounded-xl bg-primary-container text-on-primary text-[13px] font-bold shadow-md disabled:opacity-40 active:scale-[0.98] transition-transform"
            >
              Complete Sale & Update Stock
            </button>
          </div>

          {/* Today's Invoices */}
          <div className="p-4 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-2.5">
            <h3 className="text-[14px] font-bold text-on-surface">Today&apos;s Invoices</h3>
            <div className="flex flex-col gap-2">
              {sales.slice(0, 5).map((sale) => (
                <div
                  key={sale.id}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low"
                >
                  <div className="flex flex-col min-w-0">
                    <span className="text-[12px] font-bold text-on-surface">
                      {sale.invoiceNumber} · {sale.customerName}
                    </span>
                    <span className="text-[11px] text-on-surface-variant">
                      {sale.timestamp} · {sale.paymentMode}
                    </span>
                  </div>
                  <span className="text-[14px] font-bold text-on-surface tabular-nums">
                    ₹{sale.totalAmount.toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
