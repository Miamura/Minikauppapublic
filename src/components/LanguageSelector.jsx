import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { Languages, Check } from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../i18n/index.js';

const LanguageSelector = ({
  className = "absolute top-4 right-4 z-30",
  compact = false
}) => {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { lang } = useParams();
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const changeLanguage = (langCode) => {
    // Get current path without language prefix
    const pathParts = location.pathname.split('/').filter(Boolean);
    const currentLang = SUPPORTED_LANGUAGES.find(l => l.code === pathParts[0]);
    const pathWithoutLang = currentLang ? '/' + pathParts.slice(1).join('/') : location.pathname;

    // Navigate to new language URL
    const newPath = `/${langCode}${pathWithoutLang || ''}`;
    navigate(newPath);
    i18n.changeLanguage(langCode);
    setShowLanguageMenu(false);
  };

  const currentLang = SUPPORTED_LANGUAGES.find(lang => lang.code === i18n.language) || SUPPORTED_LANGUAGES[0];

  // Sort languages: current language first, then the rest in original order
  const sortedLanguages = React.useMemo(() => {
    const current = SUPPORTED_LANGUAGES.find(lang => lang.code === i18n.language);
    const others = SUPPORTED_LANGUAGES.filter(lang => lang.code !== i18n.language);
    return current ? [current, ...others] : SUPPORTED_LANGUAGES;
  }, [i18n.language]);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setShowLanguageMenu(false);
      }
    };

    if (showLanguageMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showLanguageMenu]);

  // Close menu on Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape' && showLanguageMenu) {
        setShowLanguageMenu(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [showLanguageMenu]);

  return (
    <div className={className}>
      <div className="relative">
        <button
          ref={buttonRef}
          onClick={(e) => {
            e.stopPropagation();
            setShowLanguageMenu(!showLanguageMenu);
          }}
          className={`bg-white/95 backdrop-blur-sm hover:bg-white rounded-full shadow-lg transition-all flex items-center gap-2 border border-white/20 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${
            compact ? 'p-2' : 'p-3'
          }`}
          aria-label="Select language"
          aria-expanded={showLanguageMenu}
          aria-haspopup="true"
        >
          <Languages className={compact ? 'w-4 h-4 text-gray-700' : 'w-5 h-5 text-gray-700'} />
          <span className={`font-medium text-gray-700 ${compact ? 'text-xs' : 'text-sm'}`}>
            {currentLang.nativeName}
          </span>
        </button>

        {showLanguageMenu && (
          <div
            ref={menuRef}
            className="absolute top-14 right-0 bg-white rounded-xl shadow-xl border z-50 min-w-[220px] max-h-[400px] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200"
            role="menu"
            aria-orientation="vertical"
          >
            {sortedLanguages.map((lang) => (
              <button
                key={lang.code}
                onClick={(e) => {
                  e.stopPropagation();
                  changeLanguage(lang.code);
                }}
                className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 flex items-center justify-between gap-2 min-h-[44px] ${
                  i18n.language === lang.code ? 'bg-emerald-50 text-emerald-600 font-semibold' : 'text-gray-700'
                }`}
                role="menuitem"
                aria-current={i18n.language === lang.code ? 'true' : 'false'}
              >
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{lang.nativeName}</span>
                  <span className="text-xs text-gray-500">({lang.name})</span>
                </div>
                {i18n.language === lang.code && (
                  <Check className="w-4 h-4 text-emerald-600" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LanguageSelector;