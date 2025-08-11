import React from 'react';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import moment from 'moment';
import 'moment/min/locales';

import en from './en.json';
import es from './es.json';

// Initialize i18next
i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: en,
      },
      es: {
        translation: es,
      },
    },
    lng: 'es', // default language
    fallbackLng: 'es',
    debug: false,
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    react: {
      useSuspense: false, // Disable Suspense for React Native
    },
  });

// Set moment locale
moment.locale('es');

export function getLocale(start, end) {
  try {
    const currentLang = i18n.language || 'es';
    if (start !== undefined && end !== undefined) {
      return currentLang.substring(start, end);
    }
    return currentLang;
  } catch (error) {
    console.warn('Error in getLocale:', error);
    return 'es';
  }
}

export function initTranslations() {
  const locale = getLocale();
  if (locale && locale.length >= 2) {
    moment.locale(locale.substring(0, 2));
  }
  return i18n.store.data;
}

// The method we'll use instead of a regular string
export function strings(name, params = {}) {
  try {
    return i18n.t(name, params);
  } catch (error) {
    console.warn('Error in strings function:', error);
    return name; // fallback to key name
  }
}

// Export i18n instance for direct use
export default i18n;
