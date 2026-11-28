import { LanguageCode } from './types';

interface TranslationDict {
  inventoryStock: string;
  storeLocation: string;
  aiActive: string;
  stockMaster: string;
  liveSync: string;
  scanBill: string;
  newItem: string;
  geminiAdvisor: string;
  festivalSurge: string;
  advisorSummary: string;
  suggestedOrder: string;
  autoOrder: string;
  totalSkus: string;
  activeCatalog: string;
  valuation: string;
  atPurchaseRate: string;
  lowStock: string;
  reorder: string;
  criticalReplenish: string;
  stockout: string;
  zero: string;
  customersWaiting: string;
  searchPlaceholder: string;
  fastMoving: string;
  sortedByUrgency: string;
  buy: string;
  sell: string;
  margin: string;
  profit: string;
  addStock: string;
  stockLog: string;
  zeroUnits: string;
  navDashboard: string;
  navSales: string;
  navVoiceAI: string;
  navKhata: string;
  navInventory: string;
  gstSyncBadge: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = {
  en: {
    inventoryStock: 'Inventory Stock',
    storeLocation: 'Kirana Corner • Bengaluru',
    aiActive: 'AI Active',
    stockMaster: 'Stock Master',
    liveSync: 'Live Godown & Shelf Sync',
    scanBill: 'Scan Bill',
    newItem: 'New Item',
    geminiAdvisor: 'Gemini Kirana Advisor',
    festivalSurge: 'Festival Surge',
    advisorSummary:
      'Predicted weekend surge: Edible oils & Atta demand will increase by ~35% due to Ugadi & Ramzan shopping.',
    suggestedOrder: 'Suggested: 30L Oil, 25 bags Atta',
    autoOrder: 'Auto Order',
    totalSkus: 'Total SKUs',
    activeCatalog: '96% active catalog',
    valuation: 'Valuation',
    atPurchaseRate: 'At purchase rate',
    lowStock: 'Low Stock',
    reorder: 'Reorder',
    criticalReplenish: 'Critical replenish',
    stockout: 'Stockout',
    zero: 'Zero',
    customersWaiting: 'Customers waiting',
    searchPlaceholder: 'Search items, barcode, category...',
    fastMoving: 'Fast Moving Inventory',
    sortedByUrgency: 'Sorted by Urgency',
    buy: 'Buy',
    sell: 'Sell',
    margin: 'Margin',
    profit: 'Profit',
    addStock: '+ Add Stock',
    stockLog: 'Stock Log',
    zeroUnits: 'Zero Units on shelf',
    navDashboard: 'Dashboard',
    navSales: 'Sales',
    navVoiceAI: 'Voice AI',
    navKhata: 'Khata',
    navInventory: 'Inventory',
    gstSyncBadge: 'All SKU barcodes synced with GST E-Way Bill',
  },
  kn: {
    inventoryStock: 'ದಾಸ್ತಾನು ನಿರ್ವಹಣೆ',
    storeLocation: 'ಕಿರಾಣಿ ಕಾರ್ನರ್ • ಬೆಂಗಳೂರು',
    aiActive: 'AI ಸಕ್ರಿಯ',
    stockMaster: 'ಸ್ಟಾಕ್ ಮಾಸ್ಟರ್',
    liveSync: 'ಲೈವ್ ಗೋಡೌನ್ ಮತ್ತು ಶೆಲ್ಫ್ ಸಿಂಕ್',
    scanBill: 'ಬಿಲ್ ಸ್ಕ್ಯಾನ್',
    newItem: 'ಹೊಸ ವಸ್ತು',
    geminiAdvisor: 'ಜೆಮಿನಿ ಕಿರಾಣಿ ಸಲಹೆಗಾರ',
    festivalSurge: 'ಹಬ್ಬದ ಬೇಡಿಕೆ',
    advisorSummary:
      'ವಾರಾಂತ್ಯದ ಹೆಚ್ಚಳ: ಯುಗಾದಿ ಮತ್ತು ರಂಜಾನ್ ಖರೀದಿಯಿಂದ ಎಣ್ಣೆ ಮತ್ತು ಗೋಧಿ ಹಿಟ್ಟಿನ ಬೇಡಿಕೆ ~35% ಹೆಚ್ಚಾಗಲಿದೆ.',
    suggestedOrder: 'ಸಲಹೆ: 30L ಎಣ್ಣೆ, 25 ಚೀಲ ಹಿಟ್ಟು',
    autoOrder: 'ಆಟೋ ಆರ್ಡರ್',
    totalSkus: 'ಒಟ್ಟು ವಸ್ತುಗಳು',
    activeCatalog: '96% ಸಕ್ರಿಯ ಕ್ಯಾಟಲಾಗ್',
    valuation: 'ಮೌಲ್ಯಮಾಪನ',
    atPurchaseRate: 'ಖರೀದಿ ದರದಲ್ಲಿ',
    lowStock: 'ಕಡಿಮೆ ಸ್ಟಾಕ್',
    reorder: 'ಮರು ಆರ್ಡರ್',
    criticalReplenish: 'ತುರ್ತು ಮರುಪೂರಣ',
    stockout: 'ಸ್ಟಾಕ್ ಖಾಲಿ',
    zero: 'ಶೂನ್ಯ',
    customersWaiting: 'ಗ್ರಾಹಕರು ಕಾಯುತ್ತಿದ್ದಾರೆ',
    searchPlaceholder: 'ವಸ್ತು, ಬಾರ್‌ಕೋಡ್, ವರ್ಗ ಹುಡುಕಿ...',
    fastMoving: 'ವೇಗವಾಗಿ ಮಾರಾಟವಾಗುವ ಸ್ಟಾಕ್',
    sortedByUrgency: 'ತುರ್ತು ಕ್ರಮದಲ್ಲಿ',
    buy: 'ಖರೀದಿ',
    sell: 'ಮಾರಾಟ',
    margin: 'ಲಾಭಾಂಶ',
    profit: 'ಲಾಭ',
    addStock: '+ ಸ್ಟಾಕ್ ಸೇರಿಸಿ',
    stockLog: 'ಸ್ಟಾಕ್ ದಾಖಲೆ',
    zeroUnits: 'ಶೆಲ್ಫ್‌ನಲ್ಲಿ ಶೂನ್ಯ ಸ್ಟಾಕ್',
    navDashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    navSales: 'ಮಾರಾಟ',
    navVoiceAI: 'ಧ್ವನಿ AI',
    navKhata: 'ಖಾತಾ',
    navInventory: 'ದಾಸ್ತಾನು',
    gstSyncBadge: 'ಎಲ್ಲಾ SKU ಬಾರ್‌ಕೋಡ್‌ಗಳು GST ಇ-ವೇ ಬಿಲ್‌ನೊಂದಿಗೆ ಸಿಂಕ್ ಆಗಿವೆ',
  },
  hi: {
    inventoryStock: 'इन्वेंट्री स्टॉक',
    storeLocation: 'किराना कॉर्नर • बेंगलुरु',
    aiActive: 'AI सक्रिय',
    stockMaster: 'स्टॉक मास्टर',
    liveSync: 'लाइव गोदाम और शेल्फ सिंक',
    scanBill: 'बिल स्कैन',
    newItem: 'नया आइटम',
    geminiAdvisor: 'जेमिनी किराना सलाहकार',
    festivalSurge: 'त्योहार मांग',
    advisorSummary:
      'सप्ताहांत में उछाल: उगादि और रमज़ान की खरीदारी के कारण खाद्य तेल और आटे की मांग ~35% बढ़ेगी।',
    suggestedOrder: 'सुझाव: 30L तेल, 25 बैग आटा',
    autoOrder: 'ऑटो ऑर्डर',
    totalSkus: 'कुल SKU',
    activeCatalog: '96% सक्रिय कैटलॉग',
    valuation: 'कुल मूल्य',
    atPurchaseRate: 'खरीद दर पर',
    lowStock: 'कम स्टॉक',
    reorder: 'रीऑर्डर',
    criticalReplenish: 'तुरंत भरपाई',
    stockout: 'स्टॉक खत्म',
    zero: 'शून्य',
    customersWaiting: 'ग्राहक प्रतीक्षा में',
    searchPlaceholder: 'सामान, बारकोड या श्रेणी खोजें...',
    fastMoving: 'तेजी से बिकने वाला स्टॉक',
    sortedByUrgency: 'जरूरत के अनुसार',
    buy: 'खरीद',
    sell: 'बिक्री',
    margin: 'मार्जिन',
    profit: 'मुनाफा',
    addStock: '+ स्टॉक जोड़ें',
    stockLog: 'स्टॉक लॉग',
    zeroUnits: 'शेल्फ पर शून्य स्टॉक',
    navDashboard: 'डैशबोर्ड',
    navSales: 'बिक्री',
    navVoiceAI: 'वॉइस AI',
    navKhata: 'खाता',
    navInventory: 'इन्वेंट्री',
    gstSyncBadge: 'सभी SKU बारकोड GST ई-वे बिल के साथ सिंक हैं',
  },
};
