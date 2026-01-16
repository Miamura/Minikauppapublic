import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Custom hook to set page meta tags (title, description, keywords) based on current language
 * @param {Object} metaData - Object containing meta information for different languages
 * @param {Object} metaData.en - English meta tags { title, description, keywords }
 * @param {Object} metaData.fi - Finnish meta tags { title, description, keywords }
 * @param {Object} metaData.sv - Swedish meta tags (optional)
 * etc.
 */
export const usePageMeta = (metaData) => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language || 'en';

  useEffect(() => {
    // Get meta data for current language, fallback to English
    const langMeta = metaData[currentLang] || metaData.en || {};

    // Set page title
    if (langMeta.title) {
      document.title = langMeta.title;
    }

    // Set meta description
    if (langMeta.description) {
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.name = 'description';
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', langMeta.description);
    }

    // Set meta keywords
    if (langMeta.keywords) {
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.name = 'keywords';
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.setAttribute('content', langMeta.keywords);
    }

    // Set Open Graph title
    if (langMeta.title) {
      let ogTitle = document.querySelector('meta[property="og:title"]');
      if (!ogTitle) {
        ogTitle = document.createElement('meta');
        ogTitle.setAttribute('property', 'og:title');
        document.head.appendChild(ogTitle);
      }
      ogTitle.setAttribute('content', langMeta.title);
    }

    // Set Open Graph description
    if (langMeta.description) {
      let ogDescription = document.querySelector('meta[property="og:description"]');
      if (!ogDescription) {
        ogDescription = document.createElement('meta');
        ogDescription.setAttribute('property', 'og:description');
        document.head.appendChild(ogDescription);
      }
      ogDescription.setAttribute('content', langMeta.description);
    }

    // Set Twitter title
    if (langMeta.title) {
      let twitterTitle = document.querySelector('meta[property="twitter:title"]');
      if (!twitterTitle) {
        twitterTitle = document.createElement('meta');
        twitterTitle.setAttribute('property', 'twitter:title');
        document.head.appendChild(twitterTitle);
      }
      twitterTitle.setAttribute('content', langMeta.title);
    }

    // Set Twitter description
    if (langMeta.description) {
      let twitterDescription = document.querySelector('meta[property="twitter:description"]');
      if (!twitterDescription) {
        twitterDescription = document.createElement('meta');
        twitterDescription.setAttribute('property', 'twitter:description');
        document.head.appendChild(twitterDescription);
      }
      twitterDescription.setAttribute('content', langMeta.description);
    }
  }, [currentLang, metaData]);
};
