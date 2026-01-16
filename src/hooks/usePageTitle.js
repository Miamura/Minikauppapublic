import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export const usePageTitle = (titleKey, dependencies = []) => {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const updateTitle = () => {
      if (titleKey && t) {
        document.title = t(titleKey);
      }
    };

    updateTitle();

    // Listen for language changes
    const handleLanguageChanged = () => {
      updateTitle();
    };

    i18n.on('languageChanged', handleLanguageChanged);

    return () => {
      i18n.off('languageChanged', handleLanguageChanged);
    };
  }, [titleKey, t, i18n, ...dependencies]);
};