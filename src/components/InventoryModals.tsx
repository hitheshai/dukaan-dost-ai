import React, { useEffect, useRef, useState } from 'react';
import { PROFILE_AVATAR_URL } from '../data/initialData';
import { AppNotification, CategoryId, Product, StoreProfile } from '../types';
import { ProductImage } from './ProductImage';

/* 1. Add New Product Modal */
interface NewItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProduct: (product: Omit<Product, 'id' | 'logs'>) => void;
}

export const NewItemModal: React.FC<NewItemModalProps> = ({ isOpen, onClose, onAddProduct }) => {
  const [name, setName] = useState('');
  const [packSize, setPackSize] = useState('1 kg Pack');
  const [category, setCategory] =
    useState<Exclude<CategoryId, 'all' | 'low-stock' | 'stockout'>>('Grains & Atta');
  const [supplier, setSupplier] = useState('Venkateshwara Traders');
  const [stock, setStock] = useState('12');
  const [minThreshold, setMinThreshold] = useState('8');
  const [maxCapacity, setMaxCapacity] = useState('30');
  const [buyPrice, setBuyPrice] = useState('110');
  const [sellPrice, setSellPrice] = useState('135');
  const [barcode, setBarcode] = useState(`8901030${Math.floor(10000 + Math.random() * 89999)}`);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const catLabelMap: Record<string, string> = {
      'Grains & Atta': 'Grains',
      'Edible Oils': 'Edible Oils',
      'Spices & Masalas': 'Masalas',
      'Dairy & Snacks': 'Dairy & Snacks',
    };
    onAddProduct({
      name: name.trim(),
      packSize: packSize.trim() || '1 Unit',
      category,
      categoryLabel: catLabelMap[category] || 'Groceries',
      barcode: barcode.trim(),
      supplier: supplier.trim() || 'Local Distributor',
      supplierPhone: '+91 98450 22190',
      imageUrl: '',
      stock: Math.max(0, Number(stock) || 0),
      unitLabel: 'Units',
      unitSingular: 'unit',
      minThreshold: Math.max(1, Number(minThreshold) || 5),
      maxCapacity: Math.max(5, Number(maxCapacity) || 25),
      buyPrice: Math.max(1, Number(buyPrice) || 50),
      sellPrice: Math.max(1, Number(sellPrice) || 65),
      suggestedReorderQty: 20,
    });
    setName('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:max-w-lg bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl flex flex-col gap-3 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-bold text-on-surface">Add New Kirana Product</h2>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <label className="flex flex-col gap-1 text-[11px] font-semibold text-on-surface-variant">
              Product Name
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Daawat Basmati Rice"
                className="px-3 py-2.5 rounded-xl bg-surface-container-low text-[13px] text-on-surface outline-none"
              />
            </label>
            <label className="flex flex-col gap-1 text-[11px] font-semibold text-on-surface-variant">
              Pack Size
              <input
                type="text"
                value={packSize}
                onChange={(e) => setPackSize(e.target.value)}
                placeholder="e.g., 5 kg Bag"
                className="px-3 py-2.5 rounded-xl bg-surface-container-low text-[13px] text-on-surface outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <label className="flex flex-col gap-1 text-[11px] font-semibold text-on-surface-variant">
              Category
              <select
                value={category}
                onChange={(e) =>
                  setCategory(
                    e.target.value as Exclude<CategoryId, 'all' | 'low-stock' | 'stockout'>
                  )
                }
                className="px-3 py-2.5 rounded-xl bg-surface-container-low text-[13px] text-on-surface outline-none"
              >
                <option value="Grains & Atta">Grains & Atta</option>
                <option value="Edible Oils">Edible Oils</option>
                <option value="Spices & Masalas">Spices & Masalas</option>
                <option value="Dairy & Snacks">Dairy & Snacks</option>
              </select>
            </label>
            <label className="flex flex-col gap-1 text-[11px] font-semibold text-on-surface-variant">
              Supplier
              <input
                type="text"
                value={supplier}
                onChange={(e) => setSupplier(e.target.value)}
                className="px-3 py-2.5 rounded-xl bg-surface-container-low text-[13px] text-on-surface outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <label className="flex flex-col gap-1 text-[11px] font-semibold text-on-surface-variant">
              Opening Stock
              <input
                type="number"
                min="0"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="px-3 py-2 rounded-xl bg-surface-container-low text-[13px] text-on-surface outline-none tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-1 text-[11px] font-semibold text-on-surface-variant">
              Min Alert
              <input
                type="number"
                min="1"
                value={minThreshold}
                onChange={(e) => setMinThreshold(e.target.value)}
                className="px-3 py-2 rounded-xl bg-surface-container-low text-[13px] text-on-surface outline-none tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-1 text-[11px] font-semibold text-on-surface-variant">
              Max Shelf
              <input
                type="number"
                min="1"
                value={maxCapacity}
                onChange={(e) => setMaxCapacity(e.target.value)}
                className="px-3 py-2 rounded-xl bg-surface-container-low text-[13px] text-on-surface outline-none tabular-nums"
              />
            </label>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <label className="flex flex-col gap-1 text-[11px] font-semibold text-on-surface-variant">
              Buy Rate (₹)
              <input
                type="number"
                min="1"
                value={buyPrice}
                onChange={(e) => setBuyPrice(e.target.value)}
                className="px-3 py-2 rounded-xl bg-surface-container-low text-[13px] text-on-surface outline-none tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-1 text-[11px] font-semibold text-on-surface-variant">
              Sell MRP (₹)
              <input
                type="number"
                min="1"
                value={sellPrice}
                onChange={(e) => setSellPrice(e.target.value)}
                className="px-3 py-2 rounded-xl bg-surface-container-low text-[13px] text-on-surface outline-none tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-1 text-[11px] font-semibold text-on-surface-variant">
              Barcode
              <input
                type="text"
                value={barcode}
                onChange={(e) => setBarcode(e.target.value)}
                className="px-3 py-2 rounded-xl bg-surface-container-low text-[13px] text-on-surface outline-none tabular-nums"
              />
            </label>
          </div>

          <button
            type="submit"
            className="mt-1 min-h-[44px] rounded-xl bg-primary-container text-on-primary text-[13px] font-bold shadow-md active:scale-[0.98] transition-transform"
          >
            Save Product to Catalog
          </button>
        </form>
      </div>
    </div>
  );
};

/* 2. Supplier Bill OCR Scanner Modal */
interface ScanBillModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onApplyBillRestock: (updates: { productId: string; qty: number }[], invoiceRef: string) => void;
}

export const ScanBillModal: React.FC<ScanBillModalProps> = ({
  isOpen,
  onClose,
  products,
  onApplyBillRestock,
}) => {
  const [scanning, setScanning] = useState(false);
  const [scannedInvoice, setScannedInvoice] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  if (!isOpen) return null;

  const sampleExtracted = [
    { productId: 'sku-sona-rice', name: 'Sona Masoori Rice (25 kg)', qty: 12, rate: 1150 },
    { productId: 'sku-fortune-oil', name: 'Fortune Sunlite Oil (1L)', qty: 24, rate: 122 },
    { productId: 'sku-tata-salt', name: 'Tata Salt Iodized (1 kg)', qty: 40, rate: 22 },
  ].filter((line) => products.some((p) => p.id === line.productId));

  const triggerScan = (label: string) => {
    setUploadedFileName(label);
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setScannedInvoice('GST Bill #VT-842 (Venkateshwara Traders)');
    }, 650);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:max-w-lg bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl flex flex-col gap-3.5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[22px] text-secondary">document_scanner</span>
            <h2 className="text-[17px] font-bold text-on-surface">Supplier Bill OCR Scanner</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <p className="text-[12px] text-on-surface-variant">
          Upload a wholesale GST invoice photo or test with a sample Kirana supplier bill to sync stock automatically.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <label className="cursor-pointer p-3.5 rounded-xl border border-dashed border-secondary/50 bg-surface-container-low flex flex-col items-center justify-center gap-1.5 text-center hover:bg-surface-container transition-colors">
            <span className="material-symbols-outlined text-[26px] text-secondary">upload_file</span>
            <span className="text-[12px] font-bold text-on-surface">Upload Bill Photo</span>
            <span className="text-[10px] text-on-surface-variant">JPG, PNG, PDF</span>
            <input
              type="file"
              accept="image/*,.pdf"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) triggerScan(f.name);
              }}
            />
          </label>

          <button
            type="button"
            onClick={() => triggerScan('Sample_Wholesale_Invoice_VT842.jpg')}
            className="p-3.5 rounded-xl bg-secondary-container/45 text-on-secondary-container flex flex-col items-center justify-center gap-1.5 text-center hover:bg-secondary-container/70 transition-colors"
          >
            <span className="material-symbols-outlined text-[26px]">receipt</span>
            <span className="text-[12px] font-bold">Scan Sample GST Bill</span>
            <span className="text-[10px]">Venkateshwara Traders #VT-842</span>
          </button>
        </div>

        {scanning && (
          <div className="p-4 rounded-xl bg-surface-container-low flex items-center gap-3 text-[13px] font-semibold text-secondary">
            <span className="material-symbols-outlined animate-spin">progress_activity</span>
            <span>Extracting line items from {uploadedFileName}...</span>
          </div>
        )}

        {scannedInvoice && !scanning && (
          <div className="p-3.5 rounded-xl bg-surface-container-low flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold text-on-surface">{scannedInvoice}</span>
              <span className="text-[11px] font-bold text-secondary">3 SKUs Matched</span>
            </div>
            <div className="flex flex-col gap-1.5">
              {sampleExtracted.map((line) => (
                <div
                  key={line.productId}
                  className="flex items-center justify-between p-2 rounded-lg bg-surface-container-lowest text-[12px]"
                >
                  <span className="font-semibold text-on-surface">{line.name}</span>
                  <span className="font-bold text-secondary tabular-nums">
                    +{line.qty} units @ ₹{line.rate}
                  </span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                onApplyBillRestock(
                  sampleExtracted.map((l) => ({ productId: l.productId, qty: l.qty })),
                  scannedInvoice
                );
                setScannedInvoice(null);
                onClose();
              }}
              className="min-h-[44px] rounded-xl bg-primary-container text-on-primary text-[13px] font-bold shadow-md"
            >
              Confirm & Update Shelf Stock
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* 3. Auto Order / Instant Reorder Modal */
interface AutoOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  focusProductId?: string;
  onConfirmOrder: (items: { productId: string; qty: number }[], receiveNow: boolean) => void;
}

export const AutoOrderModal: React.FC<AutoOrderModalProps> = ({
  isOpen,
  onClose,
  products,
  focusProductId,
  onConfirmOrder,
}) => {
  const candidates = focusProductId
    ? products.filter((p) => p.id === focusProductId)
    : products.filter(
        (p) =>
          p.stock <= p.minThreshold ||
          p.id === 'sku-fortune-oil' ||
          p.id === 'sku-aashirvaad-atta' ||
          p.id === 'sku-tata-salt'
      );

  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    const map: Record<string, number> = {};
    candidates.forEach((c) => {
      map[c.id] = c.suggestedReorderQty;
    });
    return map;
  });

  if (!isOpen) return null;

  const getQty = (p: Product) => quantities[p.id] ?? p.suggestedReorderQty;

  const totalCost = candidates.reduce((sum, p) => sum + getQty(p) * p.buyPrice, 0);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:max-w-lg bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl flex flex-col gap-3.5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[17px] font-bold text-on-surface">
              {focusProductId ? 'Instant Supplier Reorder' : 'Gemini Auto-Order Cart'}
            </h2>
            <p className="text-[11px] text-on-surface-variant">
              Review quantities before sending purchase order to wholesalers
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="flex flex-col gap-2 max-h-72 overflow-y-auto">
          {candidates.map((p) => {
            const q = getQty(p);
            return (
              <div
                key={p.id}
                className="p-3 rounded-xl bg-surface-container-low flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-container-high flex-shrink-0">
                    <ProductImage product={p} />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[13px] font-bold text-on-surface truncate">{p.name}</span>
                    <span className="text-[11px] text-on-surface-variant truncate">
                      {p.supplier} · ₹{p.buyPrice}/{p.unitSingular}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantities((prev) => ({ ...prev, [p.id]: Math.max(0, q - 5) }))}
                    className="w-7 h-7 rounded-lg bg-surface-container-lowest flex items-center justify-center text-on-surface shadow-xs"
                  >
                    -
                  </button>
                  <span className="w-9 text-center text-[13px] font-bold tabular-nums">{q}</span>
                  <button
                    type="button"
                    onClick={() => setQuantities((prev) => ({ ...prev, [p.id]: q + 5 }))}
                    className="w-7 h-7 rounded-lg bg-surface-container-lowest flex items-center justify-center text-on-surface shadow-xs"
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
          <span className="text-[12px] font-semibold text-on-surface-variant">Estimated PO Value</span>
          <span className="text-[18px] font-extrabold text-on-surface tabular-nums">
            ₹{totalCost.toLocaleString('en-IN')}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              onConfirmOrder(
                candidates.map((p) => ({ productId: p.id, qty: getQty(p) })).filter((x) => x.qty > 0),
                false
              );
              onClose();
            }}
            className="min-h-[44px] rounded-xl bg-surface-container-high text-on-surface text-[12px] font-bold"
          >
            Send PO to Suppliers
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirmOrder(
                candidates.map((p) => ({ productId: p.id, qty: getQty(p) })).filter((x) => x.qty > 0),
                true
              );
              onClose();
            }}
            className="min-h-[44px] rounded-xl bg-primary-container text-on-primary text-[12px] font-bold shadow-md"
          >
            Order & Receive Stock Now
          </button>
        </div>
      </div>
    </div>
  );
};

/* 4. Quick Restock Modal (+ Add Stock) */
interface RestockModalProps {
  product: Product | null;
  onClose: () => void;
  onConfirm: (productId: string, qty: number, note: string) => void;
}

export const RestockModal: React.FC<RestockModalProps> = ({ product, onClose, onConfirm }) => {
  const [qty, setQty] = useState('10');
  const [note, setNote] = useState('Wholesale Shelf Replenishment');

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl flex flex-col gap-3.5">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-bold text-on-surface">Add Stock: {product.name}</h2>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="flex gap-2">
          {[5, 10, 20, 30].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setQty(String(preset))}
              className={`flex-1 py-2 rounded-xl text-[12px] font-bold ${
                Number(qty) === preset
                  ? 'bg-secondary text-on-secondary'
                  : 'bg-surface-container-high text-on-surface'
              }`}
            >
              +{preset} {product.unitLabel}
            </button>
          ))}
        </div>

        <input
          type="number"
          min="1"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[14px] font-bold outline-none tabular-nums"
        />
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Batch or bill note"
          className="px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[13px] outline-none"
        />

        <button
          type="button"
          onClick={() => {
            const amount = Math.max(1, Number(qty) || 1);
            onConfirm(product.id, amount, note);
            onClose();
          }}
          className="min-h-[44px] rounded-xl bg-primary-container text-on-primary text-[13px] font-bold"
        >
          Confirm +{Number(qty) || 0} {product.unitLabel}
        </button>
      </div>
    </div>
  );
};

/* 5. Stock Log Modal */
export const StockLogModal: React.FC<{ product: Product | null; onClose: () => void }> = ({
  product,
  onClose,
}) => {
  if (!product) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl flex flex-col gap-3 max-h-[85vh]">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[16px] font-bold text-on-surface">{product.name} — Stock Log</h2>
            <p className="text-[11px] text-on-surface-variant">
              Current Stock: {product.stock} {product.unitLabel} · Barcode {product.barcode}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="flex flex-col gap-2 overflow-y-auto max-h-72">
          {product.logs.length === 0 ? (
            <div className="p-4 rounded-xl bg-surface-container-low text-center text-[12px] text-on-surface-variant">
              No stock movements logged yet for this item.
            </div>
          ) : (
            product.logs.map((log) => (
              <div
                key={log.id}
                className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low"
              >
                <div className="flex flex-col min-w-0">
                  <span className="text-[13px] font-semibold text-on-surface truncate">
                    {log.reason}
                  </span>
                  <span className="text-[11px] text-on-surface-variant">
                    {log.timestamp} · {log.actor}
                  </span>
                </div>
                <div className="flex flex-col items-end flex-shrink-0">
                  <span
                    className={`text-[13px] font-extrabold tabular-nums ${
                      log.delta >= 0 ? 'text-secondary' : 'text-error'
                    }`}
                  >
                    {log.delta >= 0 ? `+${log.delta}` : log.delta}
                  </span>
                  <span className="text-[10px] text-on-surface-variant tabular-nums">
                    Bal: {log.resultingStock}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

/* 6. Supplier Quick-Contact Modal */
export const SupplierContactModal: React.FC<{
  product: Product | null;
  storeProfile: StoreProfile;
  onClose: () => void;
}> = ({ product, storeProfile, onClose }) => {
  const [copied, setCopied] = useState(false);
  if (!product) return null;

  const orderMsg = `Namaste ${product.supplier}, please send ${product.suggestedReorderQty} ${product.unitLabel} of ${product.name} (${product.packSize}) to ${storeProfile.storeName}, ${storeProfile.address}.`;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl flex flex-col gap-3.5">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-bold text-on-surface">{product.supplier}</h2>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-3 rounded-xl bg-surface-container-low flex items-center justify-between">
          <div>
            <span className="text-[11px] text-on-surface-variant block">Wholesale Desk</span>
            <span className="text-[15px] font-bold text-on-surface tabular-nums">
              {product.supplierPhone}
            </span>
          </div>
          <a
            href={`tel:${product.supplierPhone.replace(/\s+/g, '')}`}
            className="min-h-[38px] px-3.5 py-2 rounded-xl bg-secondary text-on-secondary text-[12px] font-bold flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[16px]">phone</span>
            <span>Call</span>
          </a>
        </div>

        <div className="p-3 rounded-xl bg-surface-container-low text-[12px] text-on-surface">
          <span className="text-[10px] font-bold uppercase text-secondary block mb-1">
            WhatsApp Order Message
          </span>
          {orderMsg}
        </div>

        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(orderMsg);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
          className="min-h-[44px] rounded-xl bg-primary-container text-on-primary text-[13px] font-bold"
        >
          {copied ? 'Copied Order Message!' : 'Copy WhatsApp Order'}
        </button>
      </div>
    </div>
  );
};

/* 7. Barcode Lookup Modal */
interface BarcodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAdjustStock: (productId: string, delta: number, reason: string) => void;
}

export const BarcodeModal: React.FC<BarcodeModalProps> = ({
  isOpen,
  onClose,
  products,
  onAdjustStock,
}) => {
  const [code, setCode] = useState('');
  if (!isOpen) return null;

  const matched = products.find((p) => p.barcode.includes(code.trim()) && code.trim().length >= 4);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl flex flex-col gap-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[22px] text-secondary">barcode_scanner</span>
            <h2 className="text-[16px] font-bold text-on-surface">Barcode Quick Lookup</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter or tap sample barcode below..."
          className="px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[14px] font-mono outline-none"
        />

        <div className="flex flex-wrap gap-1.5">
          {products.slice(0, 4).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setCode(p.barcode)}
              className="px-2.5 py-1 rounded-lg bg-surface-container-high text-[11px] font-semibold text-on-surface hover:bg-secondary-container"
            >
              {p.name.split(' ')[0]} ({p.barcode.slice(-4)})
            </button>
          ))}
        </div>

        {matched ? (
          <div className="p-3.5 rounded-xl bg-surface-container-low flex items-center justify-between gap-2">
            <div>
              <span className="text-[14px] font-bold text-on-surface block">{matched.name}</span>
              <span className="text-[12px] text-on-surface-variant tabular-nums">
                Stock: {matched.stock} {matched.unitLabel} · ₹{matched.sellPrice}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onAdjustStock(matched.id, -1, 'Barcode Counter Scan')}
                className="px-3 py-2 rounded-xl bg-error text-on-error text-[12px] font-bold"
              >
                -1
              </button>
              <button
                type="button"
                onClick={() => onAdjustStock(matched.id, 1, 'Barcode Restock Scan')}
                className="px-3 py-2 rounded-xl bg-secondary text-on-secondary text-[12px] font-bold"
              >
                +1
              </button>
            </div>
          </div>
        ) : (
          <p className="text-[12px] text-on-surface-variant text-center py-2">
            Tap a sample barcode chip or enter a 12-digit EAN barcode.
          </p>
        )}
      </div>
    </div>
  );
};

/* 8. Notifications Modal */
interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: AppNotification[];
  onMarkAllRead: () => void;
  onJumpToInventory: () => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead,
  onJumpToInventory,
}) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl flex flex-col gap-3 max-h-[85vh]">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-bold text-on-surface">Store Alerts</h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onMarkAllRead}
              className="text-[11px] font-bold text-secondary hover:underline"
            >
              Mark all read
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2 overflow-y-auto max-h-72">
          {notifications.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => {
                onJumpToInventory();
                onClose();
              }}
              className={`text-left p-3 rounded-xl flex flex-col gap-1 transition-colors ${
                n.read ? 'bg-surface-container-low' : 'bg-error-container/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-bold text-on-surface">{n.title}</span>
                <span className="text-[10px] text-on-surface-variant">{n.time}</span>
              </div>
              <span className="text-[12px] text-on-surface-variant">{n.message}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* 9. Store Profile Modal */
interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeProfile: StoreProfile;
  gstSynced: boolean;
  onToggleGstSync: () => void;
  onUpdatePhoto: (photoUrl?: string) => void;
  onResetDemoData: () => void;
  onSignOut: () => void;
}

function resizeImageToDataUrl(file: File, maxSize = 256): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read selected image'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  storeProfile,
  gstSynced,
  onToggleGstSync,
  onUpdatePhoto,
  onResetDemoData,
  onSignOut,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imgError, setImgError] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const avatarSrc = storeProfile.photoUrl || PROFILE_AVATAR_URL;
  useEffect(() => {
    setImgError(false);
  }, [avatarSrc]);

  if (!isOpen) return null;

  const initials =
    storeProfile.storeName
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0]?.toUpperCase())
      .slice(0, 2)
      .join('') || 'DD';

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Please choose a valid image file (JPG, PNG, or WebP).');
      return;
    }

    setUploadError(null);
    setIsProcessing(true);
    try {
      const dataUrl = await resizeImageToDataUrl(file, 256);
      onUpdatePhoto(dataUrl);
    } catch {
      setUploadError('Could not process that photo. Please try another image.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl flex flex-col gap-3.5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-bold text-on-surface">Store Profile & Settings</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Store Profile"
            className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Profile Photo Picker */}
        <div className="p-4 rounded-xl bg-surface-container-low flex items-center gap-4">
          <div className="relative flex-shrink-0">
            {!imgError ? (
              <img
                src={avatarSrc}
                alt={`${storeProfile.storeName} profile`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-16 h-16 rounded-full object-cover ring-2 ring-secondary/30 shadow-sm"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-primary-container text-on-primary text-[18px] font-extrabold flex items-center justify-center">
                {initials}
              </div>
            )}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isProcessing}
              aria-label="Change Profile Photo"
              className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-primary-container text-on-primary shadow-md flex items-center justify-center hover:opacity-95 active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-[15px]">photo_camera</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          <div className="flex flex-col gap-1.5 min-w-0 flex-1">
            <span className="text-[15px] font-bold text-on-surface truncate">
              {storeProfile.storeName}
            </span>
            <span className="text-[12px] text-on-surface-variant truncate">
              {storeProfile.address}
            </span>
            <div className="flex items-center gap-2 pt-0.5 flex-wrap">
              <button
                type="button"
                disabled={isProcessing}
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[32px] px-3 py-1 rounded-lg bg-secondary-container text-on-secondary-container text-[11px] font-bold flex items-center gap-1 active:scale-95 transition-transform"
              >
                <span className="material-symbols-outlined text-[15px]">upload</span>
                <span>{isProcessing ? 'Updating...' : 'Change Photo'}</span>
              </button>
              {storeProfile.photoUrl && (
                <button
                  type="button"
                  onClick={() => onUpdatePhoto(undefined)}
                  className="min-h-[32px] px-2.5 py-1 rounded-lg bg-surface-container-high text-on-surface-variant hover:text-on-surface text-[11px] font-semibold"
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>

        {uploadError && (
          <div className="px-3 py-2 rounded-xl bg-error-container text-on-error-container text-[12px] font-semibold">
            {uploadError}
          </div>
        )}

        <div className="p-3.5 rounded-xl bg-surface-container-low flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-on-surface-variant font-semibold">Registered Mobile</span>
            <span className="text-[12px] font-bold text-on-surface tabular-nums">
              {storeProfile.phone}
            </span>
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="text-[11px] text-on-surface-variant font-semibold">GSTIN</span>
            <span className="text-[11px] font-bold text-secondary tabular-nums">
              29AABCK4812F1Z5
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
          <div>
            <span className="text-[13px] font-bold text-on-surface block">GST E-Way Bill Auto-Sync</span>
            <span className="text-[11px] text-on-surface-variant">Sync SKU barcodes on bill scan</span>
          </div>
          <button
            type="button"
            onClick={onToggleGstSync}
            className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold ${
              gstSynced
                ? 'bg-secondary text-on-secondary'
                : 'bg-surface-container-high text-on-surface-variant'
            }`}
          >
            {gstSynced ? 'Enabled' : 'Paused'}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              onResetDemoData();
              onClose();
            }}
            className="min-h-[42px] rounded-xl bg-surface-container-high text-on-surface text-[12px] font-bold hover:bg-surface-container-highest transition-colors"
          >
            Reset Demo Data
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onSignOut();
            }}
            className="min-h-[42px] rounded-xl bg-error-container text-on-error-container text-[12px] font-bold flex items-center justify-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">logout</span>
            <span>Switch Store</span>
          </button>
        </div>
      </div>
    </div>
  );
};
