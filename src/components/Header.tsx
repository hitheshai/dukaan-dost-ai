import React, { useEffect, useState } from 'react';
import { BRAND_LOGO_URL, PROFILE_AVATAR_URL } from '../data/initialData';
import { TRANSLATIONS } from '../i18n';
import { LanguageCode, StoreProfile, TabId } from '../types';

interface HeaderProps {
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  activeTab: TabId;
  storeProfile: StoreProfile;
  unreadNotifications: number;
  onOpenNotifications: () => void;
  onOpenProfile: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onChangeLanguage,
  activeTab,
  storeProfile,
  unreadNotifications,
  onOpenNotifications,
  onOpenProfile,
}) => {
  const t = TRANSLATIONS[language];
  const [logoError, setLogoError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const avatarSrc = storeProfile.photoUrl || PROFILE_AVATAR_URL;
  useEffect(() => {
    setAvatarError(false);
  }, [avatarSrc]);

  const initials = storeProfile.storeName
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0]?.toUpperCase())
    .slice(0, 2)
    .join('') || 'DD';

  const tabSubtitle: Record<TabId, string> = {
    'inventory-stock': t.inventoryStock,
    dashboard: t.navDashboard,
    sales: t.navSales,
    'khata-ledger': t.navKhata,
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] pt-safe">
      <div className="max-w-6xl mx-auto h-20 px-4 md:px-6 flex flex-col justify-center gap-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            {!logoError ? (
              <img
                alt="DUKAAN DOST AI Logo"
                className="h-8 w-8 rounded-lg object-contain flex-shrink-0"
                src={BRAND_LOGO_URL}
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="h-8 w-8 rounded-lg bg-primary-container text-secondary-container flex items-center justify-center flex-shrink-0 font-extrabold text-xs">
                DD
              </div>
            )}
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[16px] leading-6 text-on-surface font-bold tracking-tight truncate">
                  DUKAAN DOST AI
                </span>
                <span className="hidden xs:inline-block w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0" />
                <span className="text-[10px] leading-[14px] tracking-[0.04em] text-secondary font-bold uppercase hidden xs:inline whitespace-nowrap">
                  {tabSubtitle[activeTab]}
                </span>
              </div>
              <span className="text-[12px] leading-[18px] text-on-surface-variant truncate">
                {storeProfile.storeName} • {storeProfile.address}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              aria-label="Notifications"
              onClick={onOpenNotifications}
              className="relative min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container transition-colors active:scale-95"
              type="button"
            >
              <span className="material-symbols-outlined text-[22px]">notifications</span>
              {unreadNotifications > 0 && (
                <span className="absolute top-2 right-2 min-w-[16px] h-4 px-1 rounded-full bg-error text-on-error text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {unreadNotifications}
                </span>
              )}
            </button>

            <button
              aria-label="Store Profile"
              onClick={onOpenProfile}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full hover:bg-surface-container transition-colors active:scale-95"
              type="button"
            >
              {!avatarError ? (
                <img
                  alt="Store Owner Profile"
                  className="w-8 h-8 rounded-full object-cover ring-1 ring-outline-variant/50"
                  src={avatarSrc}
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarError(true)}
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary text-xs font-bold flex items-center justify-center">
                  {initials}
                </div>
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-0.5">
          <div className="inline-flex items-center bg-surface-container-high rounded-full p-0.5">
            {(
              [
                { code: 'en', label: 'EN' },
                { code: 'kn', label: 'ಕನ್ನಡ' },
                { code: 'hi', label: 'हिंदी' },
              ] as const
            ).map((lang) => {
              const active = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onChangeLanguage(lang.code)}
                  className={`px-2.5 py-0.5 rounded-full text-[10px] leading-[14px] font-bold tracking-[0.04em] transition-all whitespace-nowrap ${
                    active
                      ? 'bg-primary-container text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 text-on-surface-variant">
            <span className="w-2 h-2 rounded-full bg-secondary-container ring-2 ring-secondary/30" />
            <span className="text-[10px] leading-[14px] tracking-[0.04em] font-semibold text-secondary">
              {t.aiActive}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
