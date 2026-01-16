import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useCanonical = () => {
  const location = useLocation();

  useEffect(() => {
    // Remove existing canonical tag if any
    const existingCanonical = document.querySelector('link[rel="canonical"]');
    if (existingCanonical) {
      existingCanonical.remove();
    }

    // Create new canonical tag
    const canonical = document.createElement('link');
    canonical.rel = 'canonical';

    // Build the canonical URL based on current path
    const baseUrl = 'https://minikauppa.fi';
    const canonicalUrl = `${baseUrl}${location.pathname}`;

    canonical.href = canonicalUrl;
    document.head.appendChild(canonical);

    // Cleanup function
    return () => {
      const link = document.querySelector('link[rel="canonical"]');
      if (link) {
        link.remove();
      }
    };
  }, [location.pathname]);
};
