import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import translation resources
import en from './locales/en.json';
import de from './locales/de.json';
import fr from './locales/fr.json';
import it from './locales/it.json';
import es from './locales/es.json';
import nl from './locales/nl.json';
import pt from './locales/pt.json';
import sv from './locales/sv.json';
import da from './locales/da.json';
import no from './locales/no.json';
import fi from './locales/fi.json';
import pl from './locales/pl.json';
import cs from './locales/cs.json';
import rm from './locales/rm.json';
import tr from './locales/tr.json';
import ja from './locales/ja.json';
import zh from './locales/zh.json';
import ar from './locales/ar.json';
import et from './locales/et.json';

// Supported languages configuration - Prioritized order
// Priority: Finnish first, then English, then Nordic countries, then rest
export const SUPPORTED_LANGUAGES = [
  // Priority languages (Nordic region + English)
  { code: 'fi', name: 'Finnish', nativeName: 'Suomi' },
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska' },
  { code: 'no', name: 'Norwegian', nativeName: 'Norsk' },
  { code: 'et', name: 'Estonian', nativeName: 'Eesti' },
  { code: 'da', name: 'Danish', nativeName: 'Dansk' },

  // Other Nordic/Baltic
  { code: 'lv', name: 'Latvian', nativeName: 'Latviešu' },
  { code: 'lt', name: 'Lithuanian', nativeName: 'Lietuvių' },

  // Major EU Languages
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski' },
  { code: 'cs', name: 'Czech', nativeName: 'Čeština' },

  // Additional EU Languages
  { code: 'sk', name: 'Slovak', nativeName: 'Slovenčina' },
  { code: 'sl', name: 'Slovenian', nativeName: 'Slovenščina' },
  { code: 'hu', name: 'Hungarian', nativeName: 'Magyar' },
  { code: 'ro', name: 'Romanian', nativeName: 'Română' },
  { code: 'bg', name: 'Bulgarian', nativeName: 'Български' },
  { code: 'hr', name: 'Croatian', nativeName: 'Hrvatski' },
  { code: 'el', name: 'Greek', nativeName: 'Ελληνικά' },
  { code: 'mt', name: 'Maltese', nativeName: 'Malti' },
  { code: 'ga', name: 'Irish', nativeName: 'Gaeilge' },

  // Swiss Languages
  { code: 'rm', name: 'Romansh', nativeName: 'Rumantsch' },

  // Additional Global Languages
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية' }
];

// Initialize i18next
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      de: { translation: de },
      fr: { translation: fr },
      it: { translation: it },
      es: { translation: es },
      nl: { translation: nl },
      pt: { translation: pt },
      sv: { translation: sv },
      da: { translation: da },
      no: { translation: no },
      fi: { translation: fi },
      pl: { translation: pl },
      cs: { translation: cs },
      rm: { translation: rm },
      tr: { translation: tr },
      ja: { translation: ja },
      zh: { translation: zh },
      ar: { translation: ar },
      et: { translation: et },
      // Additional EU languages fallback to English for now
      lv: { translation: en },
      lt: { translation: en },
      sk: { translation: en },
      sl: { translation: en },
      hu: { translation: en },
      ro: { translation: en },
      bg: { translation: en },
      hr: { translation: en },
      el: { translation: en },
      mt: { translation: en },
      ga: { translation: en }
    },
    fallbackLng: 'en',
    debug: process.env.NODE_ENV === 'development',
    
    detection: {
      order: ['path', 'localStorage', 'navigator', 'htmlTag'],
      lookupFromPathIndex: 0,
      caches: ['localStorage'],
    },
    
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    
    react: {
      useSuspense: false,
    }
  });

export default i18n;