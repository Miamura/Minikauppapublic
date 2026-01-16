import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

const DynamicHreflang = () => {
  const { i18n } = useTranslation();
  const location = useLocation();
  const currentLang = i18n.language;

  // Desteklenen diller - index.js'teki SUPPORTED_LANGUAGES ile senkron
  const supportedLanguages = ['fi', 'en', 'sv', 'no', 'da', 'et'];

  useEffect(() => {
    // Önceki hreflang linklerini temizle
    const existingLinks = document.querySelectorAll('link[rel="alternate"]');
    existingLinks.forEach(link => link.remove());

    // Base URL
    const baseUrl = 'https://minikauppa.fi';
    const pathname = location.pathname;

    // Mevcut path'den dil kodunu çıkar
    let pathWithoutLang = pathname;
    supportedLanguages.forEach(lang => {
      if (pathname.startsWith(`/${lang}/`) || pathname === `/${lang}`) {
        pathWithoutLang = pathname.replace(`/${lang}`, '') || '/';
      }
    });

    // Her dil için hreflang ekle
    supportedLanguages.forEach(lang => {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = lang;
      link.href = `${baseUrl}/${lang}${pathWithoutLang}`;
      document.head.appendChild(link);
    });

    // x-default için (varsayılan dil)
    const defaultLink = document.createElement('link');
    defaultLink.rel = 'alternate';
    defaultLink.hreflang = 'x-default';
    defaultLink.href = `${baseUrl}${pathWithoutLang}`;
    document.head.appendChild(defaultLink);

  }, [currentLang, location.pathname]);

  return null; // Bu component hiçbir şey render etmez
};

export default DynamicHreflang;
