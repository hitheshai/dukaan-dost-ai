import React from 'react';
import { TRANSLATIONS } from '../i18n';
import { LanguageCode, TabId } from '../types';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onOpenVoiceAI: () => void;
  language: LanguageCode;
  lowStockCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  onOpenVoiceAI,
  language,
  lowStockCount,
}) => {
  const t = TRANSLATIONS[language];

  const navItemClass = (isActive: boolean) =>
    `flex flex-col items-center justify-center gap-0.5 min-w-[52px] min-h-[44px] transition-colors relative ${
      isActive ? 'text-secondary font-semibold' : 'text-on-surface-variant hover:text-on-surface'
    }`;

  return (
    <nav
      aria-label="Primary Bottom Navigation"
      className="fixed bottom-0 left-0 right-0 z-50 pb-safe bg-surface/95 backdrop-blur-xl shadow-[0_-2px_12px_rgba(0,0,0,0.06)] border-t border-outline-variant/25"
    >
      <div className="max-w-3xl mx-auto flex justify-around items-center h-16 px-2">
        <button
          type="button"
          onClick={() => onSelectTab('dashboard')}
          aria-current={activeTab === 'dashboard' ? 'page' : undefined}
          className={navItemClass(activeTab === 'dashboard')}
        >
          <span
            className={`material-symbols-outlined text-[22px] ${
              activeTab === 'dashboard' ? 'material-symbols-filled' : ''
            }`}
          >
            home
          </span>
          <span className="text-[10px] leading-[14px] font-bold tracking-[0.02em] whitespace-nowrap">
            {t.navDashboard}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('sales')}
          aria-current={activeTab === 'sales' ? 'page' : undefined}
          className={navItemClass(activeTab === 'sales')}
        >
          <span
            className={`material-symbols-outlined text-[22px] ${
              activeTab === 'sales' ? 'material-symbols-filled' : ''
            }`}
          >
            receipt_long
          </span>
          <span className="text-[10px] leading-[14px] font-bold tracking-[0.02em] whitespace-nowrap">
            {t.navSales}
          </span>
        </button>

        <div className="relative -top-3 flex flex-col items-center justify-center">
          <button
            type="button"
            aria-label="AI Voice Assistant"
            onClick={onOpenVoiceAI}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-secondary text-on-secondary shadow-[0_8px_24px_rgba(0,107,95,0.35)] transition-transform hover:scale-[1.03] active:scale-95"
          >
            <span className="material-symbols-outlined text-[28px]">mic</span>
          </button>
          <span className="text-[10px] leading-[14px] text-on-surface-variant mt-0.5 font-semibold whitespace-nowrap">
            {t.navVoiceAI}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelectTab('khata-ledger')}
          aria-current={activeTab === 'khata-ledger' ? 'page' : undefined}
          className={navItemClass(activeTab === 'khata-ledger')}
        >
          <span
            className={`material-symbols-outlined text-[22px] ${
              activeTab === 'khata-ledger' ? 'material-symbols-filled' : ''
            }`}
          >
            menu_book
          </span>
          <span className="text-[10px] leading-[14px] font-bold tracking-[0.02em] whitespace-nowrap">
            {t.navKhata}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('inventory-stock')}
          aria-current={activeTab === 'inventory-stock' ? 'page' : undefined}
          className={navItemClass(activeTab === 'inventory-stock')}
        >
          <span
            className={`material-symbols-outlined text-[22px] ${
              activeTab === 'inventory-stock' ? 'material-symbols-filled' : ''
            }`}
          >
            inventory_2
          </span>
          {lowStockCount > 0 && (
            <span className="absolute top-1 right-1.5 w-2 h-2 rounded-full bg-error" />
          )}
          <span className="text-[10px] leading-[14px] font-bold tracking-[0.02em] whitespace-nowrap">
            {t.navInventory}
          </span>
        </button>
      </div>
    </nav>
  );
};
