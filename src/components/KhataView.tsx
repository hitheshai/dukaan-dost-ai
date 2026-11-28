import React, { useMemo, useState } from 'react';
import { KhataCustomer } from '../types';

interface KhataViewProps {
  customers: KhataCustomer[];
  onRecordTransaction: (
    customerId: string,
    type: 'credit' | 'payment',
    amount: number,
    note: string
  ) => void;
  onAddCustomer: (payload: { name: string; phone: string; area: string; openingBalance: number }) => void;
}

export const KhataView: React.FC<KhataViewProps> = ({
  customers,
  onRecordTransaction,
  onAddCustomer,
}) => {
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string>(customers[0]?.id || '');
  const [txType, setTxType] = useState<'credit' | 'payment'>('payment');
  const [txAmount, setTxAmount] = useState('');
  const [txNote, setTxNote] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newArea, setNewArea] = useState('');
  const [newBalance, setNewBalance] = useState('');
  const [reminderSent, setReminderSent] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.area.toLowerCase().includes(q) ||
        c.phone.includes(q)
    );
  }, [customers, search]);

  const activeCustomer = customers.find((c) => c.id === selectedId) || filtered[0] || null;
  const totalDue = customers.reduce((sum, c) => sum + c.balance, 0);

  const handleTxSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCustomer) return;
    const amt = Number(txAmount);
    if (!amt || amt <= 0) return;
    onRecordTransaction(
      activeCustomer.id,
      txType,
      amt,
      txNote.trim() || (txType === 'payment' ? 'UPI / Cash Received' : 'Kirana Udhar')
    );
    setTxAmount('');
    setTxNote('');
  };

  const handleCreateCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAddCustomer({
      name: newName.trim(),
      phone: newPhone.trim() || '+91 98450 00000',
      area: newArea.trim() || 'Bengaluru',
      openingBalance: Math.max(0, Number(newBalance) || 0),
    });
    setNewName('');
    setNewPhone('');
    setNewArea('');
    setNewBalance('');
    setShowAddModal(false);
  };

  const handleSendReminder = (c: KhataCustomer) => {
    setReminderSent(`WhatsApp payment reminder prepared for ${c.name} (₹${c.balance.toLocaleString('en-IN')})`);
    setTimeout(() => setReminderSent(null), 3500);
  };

  return (
    <div className="flex flex-col w-full gap-4 pb-6 pt-2">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container shadow-sm">
            <span className="material-symbols-outlined text-[19px]">menu_book</span>
          </div>
          <div>
            <h1 className="text-[16px] font-bold text-on-surface leading-tight">
              Digital Udhar Khata
            </h1>
            <p className="text-[11px] text-on-surface-variant">
              Total Receivable: ₹{totalDue.toLocaleString('en-IN')} across{' '}
              {customers.filter((c) => c.balance > 0).length} customers
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-primary-container text-on-primary text-[12px] font-semibold flex items-center gap-1.5 shadow-md active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined text-[18px]">person_add</span>
          <span>Add Customer</span>
        </button>
      </div>

      {reminderSent && (
        <div className="p-3 rounded-xl bg-secondary-container text-on-secondary-container text-[12px] font-bold flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">mark_chat_read</span>
          <span>{reminderSent}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Customer List */}
        <div className="lg:col-span-5 flex flex-col gap-2.5">
          <div className="flex items-center px-3.5 py-2 rounded-xl bg-surface-container-lowest shadow-sm gap-2 border border-outline-variant/20">
            <span className="material-symbols-outlined text-[20px] text-on-surface-variant">search</span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customer, area, phone..."
              className="w-full bg-transparent text-[14px] text-on-surface placeholder:text-on-surface-variant outline-none py-1"
            />
          </div>

          <div className="flex flex-col gap-2">
            {filtered.map((c) => {
              const selected = activeCustomer?.id === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedId(c.id)}
                  className={`text-left p-3.5 rounded-xl flex items-center justify-between gap-3 transition-all ${
                    selected
                      ? 'bg-primary-container text-on-primary shadow-md'
                      : 'bg-surface-container-lowest text-on-surface shadow-sm hover:bg-surface-container-low'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-[13px] flex-shrink-0 ${
                        selected
                          ? 'bg-secondary-container text-on-secondary-container'
                          : 'bg-surface-container-high text-on-surface'
                      }`}
                    >
                      {c.name
                        .split(' ')
                        .map((w) => w[0])
                        .slice(0, 2)
                        .join('')}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[14px] font-bold truncate">{c.name}</span>
                      <span
                        className={`text-[11px] truncate ${
                          selected ? 'text-white/75' : 'text-on-surface-variant'
                        }`}
                      >
                        {c.area} · {c.lastActivity}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end flex-shrink-0">
                    <span
                      className={`text-[15px] font-extrabold tabular-nums ${
                        c.balance === 0
                          ? selected
                            ? 'text-secondary-fixed'
                            : 'text-secondary'
                          : selected
                          ? 'text-white'
                          : 'text-error'
                      }`}
                    >
                      ₹{c.balance.toLocaleString('en-IN')}
                    </span>
                    <span
                      className={`text-[10px] font-semibold ${
                        selected ? 'text-white/75' : 'text-on-surface-variant'
                      }`}
                    >
                      {c.balance === 0 ? 'Settled' : 'To Receive'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Ledger Detail */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          {activeCustomer ? (
            <div className="p-4 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-outline-variant/30">
                <div>
                  <h2 className="text-[17px] font-bold text-on-surface">{activeCustomer.name}</h2>
                  <p className="text-[12px] text-on-surface-variant">
                    {activeCustomer.phone} · {activeCustomer.area}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {activeCustomer.balance > 0 && (
                    <button
                      type="button"
                      onClick={() => handleSendReminder(activeCustomer)}
                      className="min-h-[38px] px-3 py-1.5 rounded-xl bg-secondary-container text-on-secondary-container text-[12px] font-bold flex items-center gap-1.5 active:scale-95 transition-transform"
                    >
                      <span className="material-symbols-outlined text-[16px]">send</span>
                      <span>Remind</span>
                    </button>
                  )}
                  <div className="px-3 py-1.5 rounded-xl bg-surface-container-low text-right">
                    <span className="text-[10px] text-on-surface-variant block">Net Due</span>
                    <span
                      className={`text-[16px] font-extrabold tabular-nums ${
                        activeCustomer.balance > 0 ? 'text-error' : 'text-secondary'
                      }`}
                    >
                      ₹{activeCustomer.balance.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Record Credit / Payment Form */}
              <form onSubmit={handleTxSubmit} className="p-3 rounded-xl bg-surface-container-low flex flex-col gap-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setTxType('payment')}
                    className={`min-h-[38px] rounded-lg text-[12px] font-bold transition-all ${
                      txType === 'payment'
                        ? 'bg-secondary text-on-secondary shadow-sm'
                        : 'bg-surface-container-lowest text-on-surface-variant'
                    }`}
                  >
                    You Got (Jama ₹)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTxType('credit')}
                    className={`min-h-[38px] rounded-lg text-[12px] font-bold transition-all ${
                      txType === 'credit'
                        ? 'bg-error text-on-error shadow-sm'
                        : 'bg-surface-container-lowest text-on-surface-variant'
                    }`}
                  >
                    You Gave (Udhar ₹)
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="number"
                    min="1"
                    required
                    value={txAmount}
                    onChange={(e) => setTxAmount(e.target.value)}
                    placeholder="Amount ₹"
                    className="px-3 py-2 rounded-xl bg-surface-container-lowest text-[13px] font-semibold text-on-surface outline-none"
                  />
                  <input
                    type="text"
                    value={txNote}
                    onChange={(e) => setTxNote(e.target.value)}
                    placeholder="Items or note (optional)"
                    className="sm:col-span-2 px-3 py-2 rounded-xl bg-surface-container-lowest text-[13px] text-on-surface outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="min-h-[40px] rounded-xl bg-primary-container text-on-primary text-[12px] font-bold active:scale-[0.98] transition-transform"
                >
                  Save Entry to Ledger
                </button>
              </form>

              {/* Transaction Timeline */}
              <div className="flex flex-col gap-2">
                <span className="text-[12px] font-bold text-on-surface">Transaction History</span>
                {activeCustomer.transactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low"
                  >
                    <div className="flex flex-col min-w-0">
                      <span className="text-[13px] font-semibold text-on-surface truncate">
                        {tx.note}
                      </span>
                      <span className="text-[11px] text-on-surface-variant">{tx.date}</span>
                    </div>
                    <span
                      className={`text-[14px] font-extrabold tabular-nums flex-shrink-0 ${
                        tx.type === 'payment' ? 'text-secondary' : 'text-error'
                      }`}
                    >
                      {tx.type === 'payment' ? '-' : '+'}₹{tx.amount.toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Add Customer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full sm:max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-2xl p-5 shadow-xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[16px] font-bold text-on-surface">Add Khata Customer</h2>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <form onSubmit={handleCreateCustomer} className="flex flex-col gap-3">
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Customer Full Name"
                className="px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[14px] outline-none"
              />
              <input
                type="tel"
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                placeholder="Mobile Number (+91 ...)"
                className="px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[14px] outline-none"
              />
              <input
                type="text"
                value={newArea}
                onChange={(e) => setNewArea(e.target.value)}
                placeholder="Neighborhood / Area"
                className="px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[14px] outline-none"
              />
              <input
                type="number"
                min="0"
                value={newBalance}
                onChange={(e) => setNewBalance(e.target.value)}
                placeholder="Opening Balance ₹ (optional)"
                className="px-3.5 py-2.5 rounded-xl bg-surface-container-low text-[14px] outline-none"
              />
              <button
                type="submit"
                className="min-h-[44px] rounded-xl bg-primary-container text-on-primary text-[13px] font-bold"
              >
                Create Khata Account
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
