import React, { useMemo, useState } from 'react';
import { TRANSLATIONS } from '../i18n';
import { CategoryId, LanguageCode, Product } from '../types';
import { ProductImage } from './ProductImage';

interface InventoryViewProps {
  products: Product[];
  language: LanguageCode;
  gstSynced: boolean;
  onAdjustStock: (productId: string, delta: number, reason?: string) => void;
  onOpenScanBill: () => void;
  onOpenNewItem: () => void;
  onOpenAutoOrder: (focusProductId?: string) => void;
  onOpenRestock: (productId: string) => void;
  onOpenStockLog: (productId: string) => void;
  onOpenSupplier: (productId: string) => void;
  onOpenBarcode: () => void;
}

export const InventoryView: React.FC<InventoryViewProps> = ({
  products,
  language,
  gstSynced,
  onAdjustStock,
  onOpenScanBill,
  onOpenNewItem,
  onOpenAutoOrder,
  onOpenRestock,
  onOpenStockLog,
  onOpenSupplier,
  onOpenBarcode,
}) => {
  const t = TRANSLATIONS[language];
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');

  const stats = useMemo(() => {
    const totalSkus = products.length;
    const totalValuation = products.reduce((sum, p) => sum + p.stock * p.buyPrice, 0);
    const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= p.minThreshold).length;
    const stockoutCount = products.filter((p) => p.stock === 0).length;
    return { totalSkus, totalValuation, lowStockCount, stockoutCount };
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (activeCategory === 'low-stock' && !(p.stock > 0 && p.stock <= p.minThreshold)) return false;
      if (activeCategory === 'stockout' && p.stock !== 0) return false;
      if (
        activeCategory !== 'all' &&
        activeCategory !== 'low-stock' &&
        activeCategory !== 'stockout' &&
        p.category !== activeCategory
      ) {
        return false;
      }

      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.barcode.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.supplier.toLowerCase().includes(q)
      );
    });

    // Sort by urgency: Critical/Low > Stockout > Healthy (preserving natural order within groups)
    const urgencyRank = (p: Product) => {
      if (p.stock > 0 && p.stock <= Math.max(2, Math.floor(p.minThreshold * 0.25))) return 1;
      if (p.stock > 0 && p.stock <= p.minThreshold) return 0;
      if (p.stock === 0) return 2;
      return 3;
    };

    return [...list].sort((a, b) => urgencyRank(a) - urgencyRank(b));
  }, [products, searchQuery, activeCategory]);

  const formatINR = (val: number) => `₹${val.toLocaleString('en-IN')}`;

  const categories: { id: CategoryId; label: string; dot?: boolean }[] = [
    { id: 'all', label: `All Items (${stats.totalSkus})` },
    { id: 'low-stock', label: `${t.lowStock} (${stats.lowStockCount})`, dot: true },
    { id: 'stockout', label: `${t.stockout} (${stats.stockoutCount})` },
    { id: 'Grains & Atta', label: 'Grains & Atta' },
    { id: 'Edible Oils', label: 'Edible Oils' },
    { id: 'Spices & Masalas', label: 'Spices & Masalas' },
    { id: 'Dairy & Snacks', label: 'Dairy & Snacks' },
  ];

  return (
    <div className="flex flex-col w-full gap-4 pb-6">
      {/* Top Utility Bar: AI Supplier Bill OCR & Manual Add */}
      <div className="flex items-center justify-between gap-2 pt-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-9 h-9 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container flex-shrink-0 shadow-sm">
            <span className="material-symbols-outlined text-[19px]">inventory_2</span>
          </div>
          <div className="flex flex-col min-w-0">
            <h1 className="text-[16px] leading-tight text-on-surface font-bold truncate">
              {t.stockMaster}
            </h1>
            <span className="text-[11px] leading-[15px] text-on-surface-variant truncate">
              {t.liveSync}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            aria-label="Smart Supplier Bill Scanner"
            onClick={onOpenScanBill}
            className="min-h-[40px] flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface-container-high text-on-surface text-[12px] font-semibold active:scale-95 transition-transform shadow-sm hover:bg-surface-container-highest whitespace-nowrap"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px] text-secondary">document_scanner</span>
            <span className="hidden xs:inline">{t.scanBill}</span>
          </button>
          <button
            aria-label="Add New Product"
            onClick={onOpenNewItem}
            className="min-h-[40px] flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary-container text-on-primary text-[12px] font-semibold active:scale-95 transition-transform shadow-md hover:opacity-95 whitespace-nowrap"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>{t.newItem}</span>
          </button>
        </div>
      </div>

      {/* Gemini Smart Stock Prediction Widget */}
      <div className="relative overflow-hidden rounded-xl bg-primary-container bg-gradient-to-br from-primary-container via-[#1b294b] to-[#0a4c45] p-4 text-on-primary shadow-md">
        <div className="relative z-10 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-lg bg-secondary-container flex items-center justify-center text-on-secondary-container flex-shrink-0">
                <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
              </div>
              <span className="text-[10px] leading-[14px] font-bold uppercase tracking-[0.06em] text-secondary-fixed truncate">
                {t.geminiAdvisor}
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-[10px] font-bold text-primary-fixed whitespace-nowrap">
              {t.festivalSurge}
            </span>
          </div>

          <p className="text-[13px] leading-relaxed text-white/90">
            {t.advisorSummary}
          </p>

          <div className="flex items-center justify-between pt-1 gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="material-symbols-outlined text-[16px] text-secondary-fixed flex-shrink-0">
                inventory
              </span>
              <span className="text-[11px] font-semibold truncate text-white/95">
                {t.suggestedOrder}
              </span>
            </div>
            <button
              onClick={() => onOpenAutoOrder()}
              className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-secondary-container text-on-secondary-container text-[11px] font-bold active:scale-95 transition-transform flex-shrink-0 shadow-sm hover:brightness-95 whitespace-nowrap"
              type="button"
            >
              {t.autoOrder}
            </button>
          </div>
        </div>
      </div>

      {/* Inventory Summary KPIs */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {/* Total SKUs */}
        <button
          type="button"
          onClick={() => setActiveCategory('all')}
          className="text-left flex flex-col p-3.5 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow transition-shadow"
        >
          <div className="flex items-center justify-between mb-1 w-full">
            <span className="text-[11px] text-on-surface-variant font-semibold">{t.totalSkus}</span>
            <span className="material-symbols-outlined text-[16px] text-on-surface-variant">category</span>
          </div>
          <span className="text-[22px] leading-[28px] text-on-surface font-extrabold tracking-tight tabular-nums">
            {stats.totalSkus}
          </span>
          <span className="text-[10px] text-secondary font-semibold mt-0.5">{t.activeCatalog}</span>
        </button>

        {/* Inventory Valuation */}
        <div className="flex flex-col p-3.5 rounded-xl bg-surface-container-lowest shadow-sm">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] text-on-surface-variant font-semibold">{t.valuation}</span>
            <span className="material-symbols-outlined text-[16px] text-secondary">
              account_balance_wallet
            </span>
          </div>
          <span className="text-[22px] leading-[28px] text-on-surface font-extrabold tracking-tight tabular-nums">
            {formatINR(stats.totalValuation)}
          </span>
          <span className="text-[10px] text-on-surface-variant mt-0.5">{t.atPurchaseRate}</span>
        </div>

        {/* Low Stock Alert */}
        <button
          type="button"
          onClick={() => setActiveCategory(activeCategory === 'low-stock' ? 'all' : 'low-stock')}
          className={`text-left flex flex-col p-3.5 rounded-xl shadow-sm transition-all ${
            activeCategory === 'low-stock'
              ? 'bg-secondary-container/40 ring-2 ring-secondary'
              : 'bg-surface-container-low hover:bg-surface-container'
          }`}
        >
          <div className="flex items-center justify-between mb-1 w-full">
            <span className="text-[11px] text-on-surface-variant font-semibold">{t.lowStock}</span>
            <span className="w-2 h-2 rounded-full bg-secondary" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[22px] leading-[28px] text-on-surface font-extrabold tracking-tight tabular-nums">
              {stats.lowStockCount}
            </span>
            <span className="px-1.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold">
              {t.reorder}
            </span>
          </div>
          <span className="text-[10px] text-on-surface-variant truncate mt-0.5">{t.criticalReplenish}</span>
        </button>

        {/* Out of Stock Alert */}
        <button
          type="button"
          onClick={() => setActiveCategory(activeCategory === 'stockout' ? 'all' : 'stockout')}
          className={`text-left flex flex-col p-3.5 rounded-xl shadow-sm transition-all ${
            activeCategory === 'stockout'
              ? 'bg-error-container ring-2 ring-error'
              : 'bg-error-container text-on-error-container hover:brightness-95'
          }`}
        >
          <div className="flex items-center justify-between mb-1 w-full">
            <span className="text-[11px] text-on-error-container font-semibold">{t.stockout}</span>
            <span className="material-symbols-outlined text-[16px] text-error">warning</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[22px] leading-[28px] text-on-error-container font-extrabold tracking-tight tabular-nums">
              {stats.stockoutCount}
            </span>
            <span className="px-1.5 py-0.5 rounded-full bg-error text-on-error text-[10px] font-bold">
              {t.zero}
            </span>
          </div>
          <span className="text-[10px] text-on-error-container truncate mt-0.5">{t.customersWaiting}</span>
        </button>
      </div>

      {/* Search & Category Filters */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center px-3.5 py-2 rounded-xl bg-surface-container-lowest shadow-sm gap-2 border border-outline-variant/20 focus-within:border-secondary">
          <span className="material-symbols-outlined text-[20px] text-on-surface-variant">search</span>
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-[14px] text-on-surface placeholder:text-on-surface-variant outline-none py-1"
            placeholder={t.searchPlaceholder}
            type="text"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchQuery('')}
              className="p-1 text-on-surface-variant hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          )}
          <button
            aria-label="Scan Barcode"
            onClick={onOpenBarcode}
            className="min-h-[36px] min-w-[36px] flex items-center justify-center p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container active:scale-95 transition-colors"
            type="button"
          >
            <span className="material-symbols-outlined text-[20px] text-secondary">barcode_scanner</span>
          </button>
        </div>

        {/* Filter Chips Carousel */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-[36px] flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-primary-container text-on-primary shadow-sm'
                    : cat.dot
                    ? 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                    : 'bg-surface-container-lowest text-on-surface-variant shadow-sm hover:text-on-surface'
                }`}
              >
                {cat.dot && (
                  <span
                    className={`w-2 h-2 rounded-full ${isActive ? 'bg-secondary-container' : 'bg-secondary'}`}
                  />
                )}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stock Items List */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between px-1">
          <span className="text-[14px] text-on-surface font-bold">{t.fastMoving}</span>
          <span className="text-[11px] text-secondary font-semibold">{t.sortedByUrgency}</span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8 rounded-xl bg-surface-container-lowest shadow-sm text-center gap-2">
            <span className="material-symbols-outlined text-[36px] text-on-surface-variant/60">
              inventory_2
            </span>
            <p className="text-[14px] font-semibold text-on-surface">No matching products found</p>
            <p className="text-[12px] text-on-surface-variant">
              Try clearing your search or switching category filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-1 px-4 py-2 rounded-xl bg-primary-container text-on-primary text-[12px] font-semibold"
            >
              Show All Items
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredProducts.map((item) => {
              const isOutOfStock = item.stock === 0;
              const isCritical =
                item.stock > 0 && item.stock <= Math.max(2, Math.floor(item.minThreshold * 0.25));
              const isLow = item.stock > 0 && item.stock <= item.minThreshold && !isCritical;
              const profitPerUnit = item.sellPrice - item.buyPrice;
              const marginPct = item.buyPrice > 0 ? ((profitPerUnit / item.buyPrice) * 100).toFixed(1) : '0.0';
              const progressPct = Math.min(
                100,
                Math.max(item.stock > 0 ? 8 : 0, Math.round((item.stock / item.maxCapacity) * 100))
              );

              if (isOutOfStock) {
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between p-3.5 rounded-xl bg-surface-container-low shadow-sm gap-3 border border-error/15"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-surface-container-highest flex-shrink-0">
                          <ProductImage product={item} />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[16px] leading-6 font-semibold text-on-surface truncate">
                              {item.name}
                            </span>
                            <span className="px-1.5 py-0.5 rounded bg-error text-on-error text-[10px] font-extrabold tracking-wide">
                              EMPTY
                            </span>
                          </div>
                          <span className="text-[12px] leading-[18px] text-on-surface-variant truncate">
                            {item.packSize} • {item.categoryLabel} • {item.barcode}
                          </span>
                          <span className="text-[11px] text-error font-semibold mt-0.5">
                            {item.customerRequestsToday
                              ? `${item.customerRequestsToday} regular customers asked today`
                              : `Supplier: ${item.supplier}`}
                          </span>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-error text-on-error text-[10px] font-extrabold flex-shrink-0 tabular-nums">
                        0 left
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-lowest gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="material-symbols-outlined text-[20px] text-error flex-shrink-0">
                          notification_important
                        </span>
                        <span className="text-[12px] text-on-surface font-semibold truncate">
                          {t.zeroUnits}
                        </span>
                      </div>
                      <button
                        onClick={() => onOpenAutoOrder(item.id)}
                        className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-primary-container text-on-primary text-[12px] font-bold active:scale-95 transition-transform shadow-sm whitespace-nowrap flex-shrink-0"
                        type="button"
                      >
                        Reorder {item.suggestedReorderQty} {item.unitLabel.toLowerCase()}
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between p-3.5 rounded-xl bg-surface-container-lowest shadow-sm gap-3"
                >
                  {/* Top Row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-surface-container-high flex-shrink-0">
                        <ProductImage product={item} />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-[16px] leading-6 font-semibold text-on-surface truncate">
                          {item.name}
                        </span>
                        <span className="text-[12px] leading-[18px] text-on-surface-variant truncate">
                          {item.packSize} • {item.categoryLabel} • {item.barcode}
                        </span>
                        <div className="flex items-center gap-1 mt-0.5 min-w-0">
                          <span className="text-[11px] text-on-surface-variant flex-shrink-0">
                            Supplier:
                          </span>
                          <span className="text-[11px] text-on-surface font-semibold truncate">
                            {item.supplier}
                          </span>
                        </div>
                      </div>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex-shrink-0 tabular-nums ${
                        isCritical
                          ? 'bg-error-container text-on-error-container'
                          : 'bg-secondary-container text-on-secondary-container'
                      }`}
                    >
                      {item.stock} left
                    </span>
                  </div>

                  {/* Stock Meter */}
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-center text-[11px]">
                      <span
                        className={`font-semibold ${isCritical ? 'text-error' : 'text-secondary'}`}
                      >
                        {isCritical
                          ? `Critical Alert (Min: ${item.minThreshold} ${item.unitLabel.toLowerCase()})`
                          : isLow
                          ? `Low Stock (Min: ${item.minThreshold} ${item.unitLabel.toLowerCase()})`
                          : `Healthy Stock (Max: ${item.maxCapacity} ${item.unitLabel.toLowerCase()})`}
                      </span>
                      <span className="text-on-surface-variant tabular-nums">
                        {item.stock} / {item.maxCapacity} {item.unitLabel}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isCritical ? 'bg-error' : 'bg-secondary'
                        }`}
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Pricing and Margins Grid */}
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low">
                    <div className="flex items-center gap-5 text-left">
                      <div>
                        <span className="text-[10px] text-on-surface-variant block font-medium">
                          {t.buy}
                        </span>
                        <span className="text-[15px] text-on-surface font-bold tabular-nums">
                          {formatINR(item.buyPrice)}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] text-on-surface-variant block font-medium">
                          {t.sell}
                        </span>
                        <span className="text-[15px] text-on-surface font-bold tabular-nums">
                          {formatINR(item.sellPrice)}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[11px] text-secondary font-semibold tabular-nums">
                        {t.margin} +{marginPct}%
                      </span>
                      <span className="text-[10px] text-on-surface-variant tabular-nums">
                        {t.profit} {formatINR(profitPerUnit)}/{item.unitSingular}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-0.5 gap-2">
                    <div className="inline-flex items-center rounded-xl bg-surface-container-high p-1">
                      <button
                        aria-label={`Decrease Stock for ${item.name}`}
                        onClick={() => onAdjustStock(item.id, -1, 'Manual Shelf Adjustment')}
                        className="w-8 h-8 rounded-lg bg-surface-container-lowest flex items-center justify-center text-on-surface active:scale-95 transition-transform shadow-xs hover:bg-white"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[16px]">remove</span>
                      </button>
                      <span className="px-3 text-[15px] text-on-surface font-bold tabular-nums min-w-[36px] text-center">
                        {item.stock}
                      </span>
                      <button
                        aria-label={`Increase Stock for ${item.name}`}
                        onClick={() => onAdjustStock(item.id, 1, 'Manual Shelf Adjustment')}
                        className="w-8 h-8 rounded-lg bg-surface-container-lowest flex items-center justify-center text-on-surface active:scale-95 transition-transform shadow-xs hover:bg-white"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[16px]">add</span>
                      </button>
                    </div>

                    {isCritical ? (
                      <button
                        onClick={() => onOpenAutoOrder(item.id)}
                        className="flex-1 min-h-[40px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-error text-on-error text-[12px] font-bold active:scale-95 transition-transform shadow-sm whitespace-nowrap"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[18px]">bolt</span>
                        <span className="truncate">
                          Instant Reorder {item.suggestedReorderQty} {item.unitLabel}
                        </span>
                      </button>
                    ) : isLow ? (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onOpenRestock(item.id)}
                          className="min-h-[40px] flex items-center gap-1 px-3 py-2 rounded-xl bg-secondary-container text-on-secondary-container text-[12px] active:scale-95 transition-transform font-bold whitespace-nowrap"
                          type="button"
                        >
                          <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
                          <span>{t.addStock}</span>
                        </button>
                        <button
                          aria-label={`Call Supplier ${item.supplier}`}
                          onClick={() => onOpenSupplier(item.id)}
                          className="min-h-[40px] min-w-[40px] flex items-center justify-center p-2 rounded-xl bg-surface-container text-on-surface-variant hover:text-on-surface active:scale-95 transition-colors"
                          type="button"
                        >
                          <span className="material-symbols-outlined text-[20px]">phone</span>
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => onOpenStockLog(item.id)}
                        className="min-h-[40px] flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface-container-high text-on-surface text-[12px] active:scale-95 transition-transform font-semibold hover:bg-surface-container-highest whitespace-nowrap"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[18px]">history</span>
                        <span>{t.stockLog}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* End of List GST E-Way Bill Sync Footer */}
      <div className="flex items-center justify-center gap-2 py-3 text-on-surface-variant">
        <span className="material-symbols-outlined text-[18px] text-secondary">verified_user</span>
        <span className="text-[11px] font-medium">
          {gstSynced
            ? `${products.length} active SKUs synced with GST E-Way Bill`
            : 'GST E-Way Bill sync paused — enable in Store Profile'}
        </span>
      </div>
    </div>
  );
};
