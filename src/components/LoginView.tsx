import React, { useState } from 'react';
import { BRAND_LOGO_URL } from '../data/initialData';
import { LanguageCode, StoreProfile } from '../types';

interface LoginViewProps {
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  onLogin: (profile: StoreProfile) => void;
}

const LOGIN_COPY: Record<
  LanguageCode,
  {
    subtitle: string;
    heading: string;
    helper: string;
    phoneLabel: string;
    phonePlaceholder: string;
    storeNameLabel: string;
    storeNamePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    submitBtn: string;
    fillSample: string;
    phoneError: string;
    storeError: string;
    addressError: string;
    trustLine: string;
  }
> = {
  en: {
    subtitle: 'Smart Kirana Inventory, Billing & Khata',
    heading: 'Sign in to your store',
    helper: 'Enter your phone number, store name, and address to open your counter.',
    phoneLabel: 'Phone Number',
    phonePlaceholder: '98450 22190',
    storeNameLabel: 'Store Name',
    storeNamePlaceholder: 'e.g., Kirana Corner',
    addressLabel: 'Store Address',
    addressPlaceholder: 'e.g., 4th Block Jayanagar, Bengaluru',
    submitBtn: 'Open My Store',
    fillSample: 'Fill sample store details',
    phoneError: 'Please enter a valid 10-digit mobile number.',
    storeError: 'Please enter your store name.',
    addressError: 'Please enter your store address.',
    trustLine: 'Saved locally on your device · Instant access to Inventory, POS & Khata',
  },
  kn: {
    subtitle: 'ಸ್ಮಾರ್ಟ್ ಕಿರಾಣಿ ದಾಸ್ತಾನು, ಬಿಲ್ಲಿಂಗ್ ಮತ್ತು ಖಾತಾ',
    heading: 'ನಿಮ್ಮ ಅಂಗಡಿಗೆ ಲಾಗಿನ್ ಆಗಿ',
    helper: 'ಕೌಂಟರ್ ತೆರೆಯಲು ನಿಮ್ಮ ಫೋನ್ ಸಂಖ್ಯೆ, ಅಂಗಡಿಯ ಹೆಸರು ಮತ್ತು ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.',
    phoneLabel: 'ಫೋನ್ ಸಂಖ್ಯೆ',
    phonePlaceholder: '98450 22190',
    storeNameLabel: 'ಅಂಗಡಿಯ ಹೆಸರು',
    storeNamePlaceholder: 'ಉದಾ: ಕಿರಾಣಿ ಕಾರ್ನರ್',
    addressLabel: 'ಅಂಗಡಿಯ ವಿಳಾಸ',
    addressPlaceholder: 'ಉದಾ: 4ನೇ ಬ್ಲಾಕ್ ಜಯನಗರ, ಬೆಂಗಳೂರು',
    submitBtn: 'ಅಂಗಡಿ ತೆರೆಯಿರಿ',
    fillSample: 'ಮಾದರಿ ವಿವರಗಳನ್ನು ತುಂಬಿಸಿ',
    phoneError: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ 10 ಅಂಕಿಯ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
    storeError: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಅಂಗಡಿಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
    addressError: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಅಂಗಡಿಯ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.',
    trustLine: 'ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಉಳಿಸಲಾಗಿದೆ · ತಕ್ಷಣದ ದಾಸ್ತಾನು ಮತ್ತು ಖಾತಾ ಪ್ರವೇಶ',
  },
  hi: {
    subtitle: 'स्मार्ट किराना इन्वेंट्री, बिलिंग और खाता',
    heading: 'अपने स्टोर में साइन इन करें',
    helper: 'काउंटर खोलने के लिए अपना फोन नंबर, दुकान का नाम और पता दर्ज करें।',
    phoneLabel: 'फोन नंबर',
    phonePlaceholder: '98450 22190',
    storeNameLabel: 'दुकान का नाम',
    storeNamePlaceholder: 'जैसे: किराना कॉर्नर',
    addressLabel: 'दुकान का पता',
    addressPlaceholder: 'जैसे: चौथा ब्लॉक जयनगर, बेंगलुरु',
    submitBtn: 'मेरा स्टोर खोलें',
    fillSample: 'सैंपल स्टोर विवरण भरें',
    phoneError: 'कृपया एक मान्य 10 अंकों का मोबाइल नंबर दर्ज करें।',
    storeError: 'कृपया अपनी दुकान का नाम दर्ज करें।',
    addressError: 'कृपया अपनी दुकान का पता दर्ज करें।',
    trustLine: 'आपके डिवाइस पर सुरक्षित रूप से सेव · इन्वेंट्री, POS और खाता तुरंत शुरू करें',
  },
};

export const LoginView: React.FC<LoginViewProps> = ({
  language,
  onChangeLanguage,
  onLogin,
}) => {
  const t = LOGIN_COPY[language];
  const [phone, setPhone] = useState('');
  const [storeName, setStoreName] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [logoError, setLogoError] = useState(false);

  const handlePhoneChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
    setPhone(digitsOnly);
    if (error) setError(null);
  };

  const handleFillSample = () => {
    setPhone('9845022190');
    setStoreName('Kirana Corner');
    setAddress('4th Block Jayanagar, Bengaluru');
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (cleanedPhone.length < 10) {
      setError(t.phoneError);
      return;
    }
    if (!storeName.trim()) {
      setError(t.storeError);
      return;
    }
    if (!address.trim()) {
      setError(t.addressError);
      return;
    }

    const formattedPhone = `+91 ${cleanedPhone.slice(0, 5)} ${cleanedPhone.slice(5)}`;
    onLogin({
      phone: formattedPhone,
      storeName: storeName.trim(),
      address: address.trim(),
    });
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      {/* Compact Top Language Bar */}
      <div className="w-full max-w-5xl mx-auto px-4 md:px-6 pt-5 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          {!logoError ? (
            <img
              alt="DUKAAN DOST AI Logo"
              src={BRAND_LOGO_URL}
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-9 w-9 rounded-xl object-contain"
            />
          ) : (
            <div className="h-9 w-9 rounded-xl bg-primary-container text-secondary-container flex items-center justify-center font-extrabold text-sm">
              DD
            </div>
          )}
          <span className="text-[17px] font-extrabold tracking-tight text-on-surface">
            DUKAAN DOST AI
          </span>
        </div>

        <div className="inline-flex items-center bg-surface-container-high rounded-full p-0.5">
          {(
            [
              { code: 'en', label: 'EN' },
              { code: 'kn', label: 'ಕನ್ನಡ' },
              { code: 'hi', label: 'हिंदी' },
            ] as const
          ).map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => onChangeLanguage(lang.code)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all whitespace-nowrap ${
                language === lang.code
                  ? 'bg-primary-container text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Layout (Mobile single-column, Desktop balanced 2-column) */}
      <div className="flex-1 w-full max-w-5xl mx-auto px-4 md:px-6 py-6 md:py-10 flex items-center justify-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Brand Value Panel */}
          <div className="lg:col-span-5 rounded-2xl bg-primary-container bg-gradient-to-br from-primary-container via-[#1a294d] to-[#0a4c45] p-6 md:p-8 text-on-primary shadow-md flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <div className="w-11 h-11 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-[24px]">storefront</span>
              </div>
              <h1 className="text-[24px] md:text-[28px] leading-tight font-extrabold tracking-tight text-white">
                {t.subtitle}
              </h1>
              <p className="text-[13px] leading-relaxed text-white/80">
                Track shelf stock, scan wholesale supplier bills, create quick UPI or Cash counter bills, and manage customer Udhar Khata in English, Kannada, or Hindi.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 pt-2 border-t border-white/10">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px] text-secondary-fixed">
                  inventory_2
                </span>
                <span className="text-[13px] font-medium text-white/90">
                  Live low-stock alerts & instant reorder
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px] text-secondary-fixed">
                  document_scanner
                </span>
                <span className="text-[13px] font-medium text-white/90">
                  Supplier GST bill OCR & barcode lookup
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px] text-secondary-fixed">
                  mic
                </span>
                <span className="text-[13px] font-medium text-white/90">
                  Hands-free Voice AI for busy counter hours
                </span>
              </div>
            </div>
          </div>

          {/* Login Form Card */}
          <div className="lg:col-span-7 rounded-2xl bg-surface-container-lowest p-6 md:p-8 shadow-sm border border-outline-variant/25 flex flex-col justify-center">
            <div className="flex flex-col gap-1 mb-6">
              <h2 className="text-[22px] font-extrabold text-on-surface tracking-tight">
                {t.heading}
              </h2>
              <p className="text-[13px] text-on-surface-variant">{t.helper}</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              {/* Phone Number */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="login-phone"
                  className="text-[12px] font-bold text-on-surface"
                >
                  {t.phoneLabel}
                </label>
                <div className="flex items-center rounded-xl bg-surface-container-low border border-outline-variant/40 focus-within:border-secondary focus-within:bg-white transition-colors overflow-hidden">
                  <span className="px-3.5 py-3 text-[14px] font-bold text-on-surface-variant bg-surface-container/60 border-r border-outline-variant/30 select-none tabular-nums">
                    +91
                  </span>
                  <input
                    id="login-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    placeholder={t.phonePlaceholder}
                    className="w-full px-3.5 py-3 bg-transparent text-[15px] font-semibold text-on-surface placeholder:text-on-surface-variant/60 outline-none tabular-nums"
                  />
                </div>
              </div>

              {/* Store Name */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="login-store-name"
                  className="text-[12px] font-bold text-on-surface"
                >
                  {t.storeNameLabel}
                </label>
                <div className="flex items-center gap-2.5 px-3.5 rounded-xl bg-surface-container-low border border-outline-variant/40 focus-within:border-secondary focus-within:bg-white transition-colors">
                  <span className="material-symbols-outlined text-[20px] text-on-surface-variant">
                    store
                  </span>
                  <input
                    id="login-store-name"
                    type="text"
                    autoComplete="organization"
                    value={storeName}
                    onChange={(e) => {
                      setStoreName(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder={t.storeNamePlaceholder}
                    className="w-full py-3 bg-transparent text-[14px] font-medium text-on-surface placeholder:text-on-surface-variant/60 outline-none"
                  />
                </div>
              </div>

              {/* Store Address */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="login-address"
                  className="text-[12px] font-bold text-on-surface"
                >
                  {t.addressLabel}
                </label>
                <div className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 focus-within:border-secondary focus-within:bg-white transition-colors">
                  <span className="material-symbols-outlined text-[20px] text-on-surface-variant mt-0.5">
                    location_on
                  </span>
                  <textarea
                    id="login-address"
                    rows={2}
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder={t.addressPlaceholder}
                    className="w-full bg-transparent text-[14px] font-medium text-on-surface placeholder:text-on-surface-variant/60 outline-none resize-none"
                  />
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="px-3.5 py-2.5 rounded-xl bg-error-container text-on-error-container text-[12px] font-semibold flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px] text-error">error</span>
                  <span>{error}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-2">
                <button
                  type="submit"
                  className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-primary-container text-on-primary text-[14px] font-bold shadow-md hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <span>{t.submitBtn}</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
                <button
                  type="button"
                  onClick={handleFillSample}
                  className="min-h-[48px] px-4 py-3 rounded-xl bg-surface-container-high text-on-surface text-[12px] font-bold hover:bg-surface-container-highest active:scale-[0.98] transition-all whitespace-nowrap"
                >
                  {t.fillSample}
                </button>
              </div>
            </form>

            <p className="mt-5 text-[11px] text-on-surface-variant flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[15px] text-secondary">
                verified_user
              </span>
              <span>{t.trustLine}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
