import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Cookie, Shield } from 'lucide-react';

const CookieConsent = () => {
  const { t } = useTranslation();
  const [showBanner, setShowBanner] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setTimeout(() => setShowBanner(true), 1000);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setShowBanner(false);

    // Load Google Analytics dynamically
    const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

    if (!GA_MEASUREMENT_ID) {
      console.warn('Google Analytics Measurement ID not configured');
      return;
    }

    if (!window.gtag || !document.querySelector('script[src*="googletagmanager"]')) {
      const script = document.createElement('script');
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
      script.async = true;
      document.head.appendChild(script);

      script.onload = function() {
        window.dataLayer = window.dataLayer || [];
        function gtag(){window.dataLayer.push(arguments);}
        window.gtag = gtag;
        gtag('js', new Date());
        gtag('config', GA_MEASUREMENT_ID, {
          'anonymize_ip': true,
          'send_page_view': true
        });
      };
    } else {
      // GA already loaded, just update consent
      window.gtag('consent', 'update', {
        'analytics_storage': 'granted'
      });
    }
  };

  const handleReject = () => {
    localStorage.setItem('cookieConsent', 'rejected');
    setShowBanner(false);

    // Disable Google Analytics
    window.gtag('consent', 'update', {
      'analytics_storage': 'denied'
    });
  };

  if (!showBanner) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 pointer-events-none">
      <div className="pointer-events-auto w-full max-w-2xl bg-[#FAF8F5] rounded-3xl shadow-2xl border border-[#D4C5B0] overflow-hidden animate-slide-up backdrop-blur-sm">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#3D4A3A] to-[#556B50] p-5 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <Cookie className="w-6 h-6" />
            <h3 className="font-serif font-semibold text-lg">{t('cookieConsent.title')}</h3>
          </div>
          <button
            onClick={handleReject}
            className="hover:bg-white/20 rounded-xl p-2 transition-all duration-200"
            aria-label={t('cookieConsent.close')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-[#2C2C2C] mb-5 leading-relaxed">
            {t('cookieConsent.description')}
          </p>

          {showDetails && (
            <div className="mb-5 p-5 bg-white/60 backdrop-blur-sm rounded-2xl border border-[#E8DCC8] text-sm space-y-4">
              <div>
                <div className="flex items-center gap-2 font-semibold text-[#3D4A3A] mb-2">
                  <Shield className="w-5 h-5 text-[#3D4A3A]" />
                  {t('cookieConsent.essentialTitle')}
                </div>
                <p className="text-[#5C5C5C] leading-relaxed">
                  {t('cookieConsent.essentialDescription')}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 font-semibold text-[#3D4A3A] mb-2">
                  <Cookie className="w-5 h-5 text-[#6B8E67]" />
                  {t('cookieConsent.analyticsTitle')}
                </div>
                <p className="text-[#5C5C5C] leading-relaxed">
                  {t('cookieConsent.analyticsDescription')}
                </p>
              </div>
            </div>
          )}

          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-[#3D4A3A] hover:text-[#556B50] text-sm font-semibold mb-5 underline decoration-2 underline-offset-4 transition-colors duration-200"
          >
            {showDetails ? t('cookieConsent.hideDetails') : t('cookieConsent.showDetails')}
          </button>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleAccept}
              className="flex-1 bg-gradient-to-r from-[#3D4A3A] to-[#556B50] text-white px-6 py-3.5 rounded-xl font-semibold hover:from-[#2C3A2C] hover:to-[#3D4A3A] transition-all duration-200 shadow-lg shadow-[#3D4A3A]/20"
            >
              {t('cookieConsent.acceptAll')}
            </button>
            <button
              onClick={handleReject}
              className="flex-1 bg-white border-2 border-[#D4C5B0] text-[#3D4A3A] px-6 py-3.5 rounded-xl font-semibold hover:bg-[#F5F0E8] hover:border-[#C4B5A0] transition-all duration-200"
            >
              {t('cookieConsent.rejectAnalytics')}
            </button>
          </div>

          <p className="text-sm text-[#5C5C5C] mt-5 text-center leading-relaxed">
            {t('cookieConsent.policyText')}{' '}
            <a href="/cookies" className="text-[#3D4A3A] font-semibold hover:text-[#556B50] underline decoration-2 underline-offset-2 transition-colors duration-200">
              {t('cookieConsent.cookiePolicy')}
            </a>
            {' '}{t('cookieConsent.and')}{' '}
            <a href="/privacy" className="text-[#3D4A3A] font-semibold hover:text-[#556B50] underline decoration-2 underline-offset-2 transition-colors duration-200">
              {t('cookieConsent.privacyPolicy')}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
