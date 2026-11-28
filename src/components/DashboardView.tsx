import React from 'react';
import { KhataCustomer, Product, PurchaseOrder, SaleInvoice, TabId } from '../types';
import { ProductImage } from './ProductImage';

interface DashboardViewProps {
  storeName: string;
  products: Product[];
  sales: SaleInvoice[];
  khataCustomers: KhataCustomer[];
  purchaseOrders: PurchaseOrder[];
  onNavigateTab: (tab: TabId) => void;
  onOpenScanBill: () => void;
  onOpenAutoOrder: (productId?: string) => void;
  onOpenVoiceAI: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  storeName,
  products,
  sales,
  khataCustomers,
  purchaseOrders,
  onNavigateTab,
  onOpenScanBill,
  onOpenAutoOrder,
  onOpenVoiceAI,
}) => {
  const todayRevenue = sales.reduce((sum, s) => sum + s.totalAmount, 0);
  const todayProfit = sales.reduce((sum, s) => sum + s.totalProfit, 0);
  const upiRevenue = sales
    .filter((s) => s.paymentMode === 'UPI')
    .reduce((sum, s) => sum + s.totalAmount, 0);
  const cashRevenue = sales
    .filter((s) => s.paymentMode === 'Cash')
    .reduce((sum, s) => sum + s.totalAmount, 0);
  const totalKhataDue = khataCustomers.reduce((sum, c) => sum + c.balance, 0);

  const urgentItems = products.filter((p) => p.stock <= p.minThreshold).slice(0, 4);

  const weeklyBars = [
    { day: 'Mon', amount: 8400 },
    { day: 'Tue', amount: 9250 },
    { day: 'Wed', amount: 7800 },
    { day: 'Thu', amount: 10600 },
    { day: 'Fri', amount: 11900 },
    { day: 'Sat', amount: 14200 },
    { day: 'Today', amount: Math.max(todayRevenue, 2866) },
  ];
  const maxBar = Math.max(...weeklyBars.map((b) => b.amount), 1);

  return (
    <div className="flex flex-col w-full gap-4 pb-6 pt-2">
      {/* Greeting & Quick Action Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-primary-container bg-gradient-to-br from-primary-container via-[#1a294d] to-[#0a4c45] rounded-xl p-4 text-on-primary shadow-md">
        <div className="flex flex-col gap-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-fixed">
            Good Evening • {storeName}
          </span>
          <h1 className="text-[20px] leading-7 font-bold text-white">
            Store Pulse & Daily Summary
          </h1>
          <p className="text-[12px] text-white/80">
            {sales.length} bills generated today · {urgentItems.length} SKUs need attention
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => onNavigateTab('sales')}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-secondary-container text-on-secondary-container text-[12px] font-bold flex items-center gap-1.5 active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-[18px]">point_of_sale</span>
            <span>New Bill</span>
          </button>
          <button
            type="button"
            onClick={onOpenScanBill}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white/15 text-white text-[12px] font-semibold flex items-center gap-1.5 hover:bg-white/20 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">document_scanner</span>
            <span>Scan Bill</span>
          </button>
          <button
            type="button"
            onClick={onOpenVoiceAI}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white/15 text-white text-[12px] font-semibold flex items-center gap-1.5 hover:bg-white/20 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">mic</span>
            <span>Voice AI</span>
          </button>
        </div>
      </div>

      {/* 4 Store KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3.5 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-semibold text-on-surface-variant">Today&apos;s Sales</span>
            <span className="material-symbols-outlined text-[16px] text-secondary">trending_up</span>
          </div>
          <span className="text-[22px] font-extrabold text-on-surface tabular-nums">
            ₹{todayRevenue.toLocaleString('en-IN')}
          </span>
          <span className="text-[10px] text-secondary font-semibold mt-0.5 tabular-nums">
            UPI ₹{upiRevenue.toLocaleString('en-IN')} · Cash ₹{cashRevenue.toLocaleString('en-IN')}
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-semibold text-on-surface-variant">Net Margin</span>
            <span className="material-symbols-outlined text-[16px] text-secondary">savings</span>
          </div>
          <span className="text-[22px] font-extrabold text-on-surface tabular-nums">
            ₹{todayProfit.toLocaleString('en-IN')}
          </span>
          <span className="text-[10px] text-on-surface-variant mt-0.5 tabular-nums">
            {todayRevenue > 0 ? ((todayProfit / todayRevenue) * 100).toFixed(1) : '0.0'}% avg margin
          </span>
        </div>

        <button
          type="button"
          onClick={() => onNavigateTab('khata-ledger')}
          className="text-left p-3.5 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col hover:shadow transition-shadow"
        >
          <div className="flex items-center justify-between mb-1 w-full">
            <span className="text-[11px] font-semibold text-on-surface-variant">Khata Receivable</span>
            <span className="material-symbols-outlined text-[16px] text-on-surface-variant">menu_book</span>
          </div>
          <span className="text-[22px] font-extrabold text-on-surface tabular-nums">
            ₹{totalKhataDue.toLocaleString('en-IN')}
          </span>
          <span className="text-[10px] text-secondary font-semibold mt-0.5">
            {khataCustomers.filter((c) => c.balance > 0).length} active accounts
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('inventory-stock')}
          className="text-left p-3.5 rounded-xl bg-surface-container-low shadow-sm flex flex-col hover:bg-surface-container transition-colors"
        >
          <div className="flex items-center justify-between mb-1 w-full">
            <span className="text-[11px] font-semibold text-on-surface-variant">Purchase Orders</span>
            <span className="material-symbols-outlined text-[16px] text-secondary">local_shipping</span>
          </div>
          <span className="text-[22px] font-extrabold text-on-surface tabular-nums">
            {purchaseOrders.length}
          </span>
          <span className="text-[10px] text-on-surface-variant mt-0.5">
            {purchaseOrders.filter((p) => p.status === 'Dispatched').length} in transit
          </span>
        </button>
      </div>

      {/* Two-Column Analytics & Urgent Reorder Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Weekly Sales Bar Chart */}
        <div className="p-4 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[15px] font-bold text-on-surface">7-Day Counter Revenue</h2>
              <p className="text-[11px] text-on-surface-variant">Weekend Ugadi surge building up</p>
            </div>
            <span className="text-[12px] font-bold text-secondary tabular-nums">+18.4% WoW</span>
          </div>

          <div className="flex items-end justify-between gap-2 h-36 pt-4 px-1">
            {weeklyBars.map((bar, idx) => {
              const heightPct = Math.max(18, Math.round((bar.amount / maxBar) * 100));
              const isToday = idx === weeklyBars.length - 1;
              return (
                <div key={bar.day} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <span className="text-[9px] font-semibold text-on-surface-variant tabular-nums">
                    ₹{(bar.amount / 1000).toFixed(1)}k
                  </span>
                  <div className="w-full max-w-[32px] bg-surface-container-low rounded-t-lg h-full flex items-end overflow-hidden">
                    <div
                      className={`w-full rounded-t-lg transition-all duration-300 ${
                        isToday ? 'bg-secondary' : 'bg-primary-container/80'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span
                    className={`text-[10px] font-semibold ${
                      isToday ? 'text-secondary font-bold' : 'text-on-surface-variant'
                    }`}
                  >
                    {bar.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Urgent Replenishment Queue */}
        <div className="p-4 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[15px] font-bold text-on-surface">Priority Replenishment</h2>
              <p className="text-[11px] text-on-surface-variant">Items below threshold needing reorder</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('inventory-stock')}
              className="text-[12px] font-semibold text-secondary hover:underline"
            >
              View all
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {urgentItems.length === 0 ? (
              <div className="p-4 rounded-lg bg-surface-container-low text-center text-[12px] text-on-surface-variant">
                All shelves are well stocked!
              </div>
            ) : (
              urgentItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-surface-container-low"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-container-high flex-shrink-0">
                      <ProductImage product={item} />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[13px] font-semibold text-on-surface truncate">
                        {item.name}
                      </span>
                      <span
                        className={`text-[11px] font-semibold tabular-nums ${
                          item.stock === 0 ? 'text-error' : 'text-on-surface-variant'
                        }`}
                      >
                        {item.stock === 0
                          ? 'Out of stock (0 left)'
                          : `${item.stock} ${item.unitLabel} left · Min ${item.minThreshold}`}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenAutoOrder(item.id)}
                    className={`min-h-[34px] px-3 py-1 rounded-lg text-[11px] font-bold flex-shrink-0 active:scale-95 transition-transform ${
                      item.stock === 0
                        ? 'bg-error text-on-error'
                        : 'bg-secondary-container text-on-secondary-container'
                    }`}
                  >
                    Reorder
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Recent Counter Bills */}
      <div className="p-4 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-bold text-on-surface">Recent Counter Bills</h2>
          <button
            type="button"
            onClick={() => onNavigateTab('sales')}
            className="text-[12px] font-semibold text-secondary hover:underline"
          >
            Open Billing Counter
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {sales.slice(0, 3).map((sale) => (
            <div
              key={sale.id}
              className="p-3 rounded-xl bg-surface-container-low flex flex-col gap-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-bold text-on-surface">{sale.invoiceNumber}</span>
                <span className="text-[11px] font-semibold text-secondary">{sale.paymentMode}</span>
              </div>
              <span className="text-[12px] text-on-surface-variant truncate">
                {sale.customerName} · {sale.items.length} items
              </span>
              <div className="flex items-center justify-between pt-1 border-t border-outline-variant/30">
                <span className="text-[10px] text-on-surface-variant">{sale.timestamp}</span>
                <span className="text-[14px] font-bold text-on-surface tabular-nums">
                  ₹{sale.totalAmount.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
