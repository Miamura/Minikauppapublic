import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES } from '../i18n/index.js';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { useCanonical } from '../hooks/useCanonical';
import { usePageMeta } from '../hooks/usePageMeta';

const TartaryBuckwheatTea = () => {
  const navigate = useNavigate();
  const { i18n, t } = useTranslation();
  useCanonical();

  // Multi-language SEO meta tags
  usePageMeta({
    en: {
      title: 'Minikauppa - Tartary Buckwheat Tea from Finland',
      description: 'Premium tartary buckwheat tea from Finland. 100% caffeine-free, rich in antioxidants. Fast EU shipping. Order now!',
      keywords: 'buckwheat tea, organic tea, caffeine-free, minikauppa, Finland, herbal tea, antioxidants, rutin'
    },
    fi: {
      title: 'Minikauppa - Tattaritee Suomesta | Luomu Tattari Tee',
      description: 'Premium tattaritee Suomesta. 100% kofeiiniton, runsaasti antioksidantteja. Nopea toimitus EU:ssa. Tilaa nyt!',
      keywords: 'tattaritee, tattari tee, luomu tee, kofeiiniton, minikauppa, Suomi, yrttitee, antioksidantit, rutiini'
    },
    sv: {
      title: 'Minikauppa - Bovetetea från Finland',
      description: 'Premium bovetetea från Finland. 100% koffeinfritt, rikt på antioxidanter. Snabb EU-leverans.',
      keywords: 'bovetetea, ekologiskt te, koffeinfritt, minikauppa, Finland, örtte, antioxidanter'
    },
    no: {
      title: 'Minikauppa - Bokhvete Te fra Finland',
      description: 'Premium bokhvete te fra Finland. 100% koffeinfritt, rikt på antioksidanter. Rask EU-levering.',
      keywords: 'bokhvete te, økologisk te, koffeinfritt, minikauppa, Finland, urtete, antioksidanter'
    },
    da: {
      title: 'Minikauppa - Boghvede Te fra Finland',
      description: 'Premium boghvede te fra Finland. 100% koffeinfrit, rigt på antioxidanter. Hurtig EU-levering.',
      keywords: 'boghvede te, økologisk te, koffeinfrit, minikauppa, Finland, urtete, antioxidanter'
    },
    et: {
      title: 'Minikauppa - Tatar Tee Soomest',
      description: 'Premium tatar tee Soomest. 100% kofeiinivaba, rohke antioksüdantide sisaldusega. Kiire EU kohaletoimetamine.',
      keywords: 'tatar tee, mahe tee, kofeiinivaba, minikauppa, Soome, rohutee, antioksüdandid'
    }
  });
  const [quantity, setQuantity] = useState(1);
  const [activeFaq, setActiveFaq] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const languageMenuRef = useRef(null);
  const languageButtonRef = useRef(null);

  const price = 11.90;

  const currentLang = SUPPORTED_LANGUAGES.find(lang => lang.code === i18n.language) || SUPPORTED_LANGUAGES[0];

  const changeLanguage = (langCode) => {
    i18n.changeLanguage(langCode);
    setShowLanguageMenu(false);
  };

  useEffect(() => {
    // Use IntersectionObserver for better performance (no forced reflows)
    const reveals = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optionally unobserve after revealing
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -150px 0px'
      }
    );

    reveals.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  // Close language menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        languageMenuRef.current &&
        !languageMenuRef.current.contains(event.target) &&
        languageButtonRef.current &&
        !languageButtonRef.current.contains(event.target)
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
        languageButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [showLanguageMenu]);

  const updateQuantity = (change) => {
    setQuantity(prev => Math.max(1, Math.min(10, prev + change)));
  };

  const handleAddToCart = () => {
    navigate('/tartary-buckwheat-tea-payment', {
      state: {
        quantity,
        totalPrice: parseFloat((price * quantity).toFixed(2))
      }
    });
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      qKey: "tartaryBuckwheatTea.faq.questions.whatIsTartaryBuckwheat.question",
      aKey: "tartaryBuckwheatTea.faq.questions.whatIsTartaryBuckwheat.answer"
    },
    {
      qKey: "tartaryBuckwheatTea.faq.questions.containsCaffeine.question",
      aKey: "tartaryBuckwheatTea.faq.questions.containsCaffeine.answer"
    },
    {
      qKey: "tartaryBuckwheatTea.faq.questions.taste.question",
      aKey: "tartaryBuckwheatTea.faq.questions.taste.answer"
    },
    {
      qKey: "tartaryBuckwheatTea.faq.questions.glutenFree.question",
      aKey: "tartaryBuckwheatTea.faq.questions.glutenFree.answer"
    },
    {
      qKey: "tartaryBuckwheatTea.faq.questions.shipping.question",
      aKey: "tartaryBuckwheatTea.faq.questions.shipping.answer"
    },
    {
      qKey: "tartaryBuckwheatTea.faq.questions.payment.question",
      aKey: "tartaryBuckwheatTea.faq.questions.payment.answer"
    },
    {
      qKey: "tartaryBuckwheatTea.faq.questions.storage.question",
      aKey: "tartaryBuckwheatTea.faq.questions.storage.answer"
    }
  ];

  return (
    <div className="font-dm-sans text-gray-800 bg-[#FAF8F5]">
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fade-in-up {
          animation: fadeInUp 0.6s ease forwards;
        }

        .delay-1 { animation-delay: 0.1s; }
        .delay-2 { animation-delay: 0.2s; }
        .delay-3 { animation-delay: 0.3s; }
        .delay-4 { animation-delay: 0.4s; }

        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s ease;
        }

        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      {/* Top Bar */}
      <div className="bg-[#3D4A3A] text-white py-2 text-center text-sm tracking-wide">
        <span className="opacity-90">{t('tartaryBuckwheatTea.topBar.shipsAcrossEurope')}</span>
        <span className="mx-4 opacity-40">•</span>
        <span className="opacity-90">{t('tartaryBuckwheatTea.topBar.safePaymentWithKlarna')}</span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#FAF8F5]/95 backdrop-blur-xl border-b border-[#3D4A3A]/10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex items-center justify-between py-4">
            <a href="#" className="font-cormorant text-2xl font-semibold text-[#3D4A3A] tracking-tight">
              {t('tartaryBuckwheatTea.header.brand')}
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#benefits" className="text-sm text-gray-600 hover:text-[#3D4A3A] transition relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1.5px] after:bg-[#8A9A7D] after:transition-all hover:after:w-full">
                {t('tartaryBuckwheatTea.header.benefits')}
              </a>
              <a href="#taste" className="text-sm text-gray-600 hover:text-[#3D4A3A] transition relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1.5px] after:bg-[#8A9A7D] after:transition-all hover:after:w-full">
                {t('tartaryBuckwheatTea.header.taste')}
              </a>
              <a href="#brew" className="text-sm text-gray-600 hover:text-[#3D4A3A] transition relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1.5px] after:bg-[#8A9A7D] after:transition-all hover:after:w-full">
                {t('tartaryBuckwheatTea.header.howToBrew')}
              </a>
              <a href="#shipping" className="text-sm text-gray-600 hover:text-[#3D4A3A] transition relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1.5px] after:bg-[#8A9A7D] after:transition-all hover:after:w-full">
                {t('tartaryBuckwheatTea.header.shipping')}
              </a>
              <a href="#faq" className="text-sm text-gray-600 hover:text-[#3D4A3A] transition relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1.5px] after:bg-[#8A9A7D] after:transition-all hover:after:w-full">
                {t('tartaryBuckwheatTea.header.faq')}
              </a>
            </nav>

            <div className="flex items-center gap-4">
              <div className="hidden md:block relative">
                <button
                  ref={languageButtonRef}
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowLanguageMenu(!showLanguageMenu);
                  }}
                  className="bg-[#3D4A3A] text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-[#4A5A47] transition shadow-md hover:shadow-lg hover:-translate-y-0.5"
                  aria-label="Select language"
                  aria-expanded={showLanguageMenu}
                  aria-haspopup="true"
                >
                  {currentLang.nativeName}
                </button>

                {showLanguageMenu && (
                  <div
                    ref={languageMenuRef}
                    className="absolute top-14 right-0 bg-white rounded-xl shadow-xl border z-50 min-w-[220px] max-h-[400px] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200"
                    role="menu"
                    aria-orientation="vertical"
                  >
                    {SUPPORTED_LANGUAGES.map((lang) => (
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
                          <svg className="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden flex flex-col gap-[5px] p-2"
                aria-label="Open menu"
                aria-expanded={mobileMenuOpen}
              >
                <span className="block w-5 h-0.5 bg-[#3D4A3A] rounded transition"></span>
                <span className="block w-5 h-0.5 bg-[#3D4A3A] rounded transition"></span>
                <span className="block w-5 h-0.5 bg-[#3D4A3A] rounded transition"></span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav className="fixed inset-0 z-[200] bg-[#FAF8F5] flex flex-col items-center justify-center gap-8 p-8">
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-6 right-6 text-3xl text-[#3D4A3A]"
            aria-label="Close menu"
          >
            ✕
          </button>
          <a href="#benefits" onClick={() => setMobileMenuOpen(false)} className="font-cormorant text-2xl text-[#3D4A3A]">{t('tartaryBuckwheatTea.header.benefits')}</a>
          <a href="#taste" onClick={() => setMobileMenuOpen(false)} className="font-cormorant text-2xl text-[#3D4A3A]">{t('tartaryBuckwheatTea.header.taste')}</a>
          <a href="#brew" onClick={() => setMobileMenuOpen(false)} className="font-cormorant text-2xl text-[#3D4A3A]">{t('tartaryBuckwheatTea.header.howToBrew')}</a>
          <a href="#shipping" onClick={() => setMobileMenuOpen(false)} className="font-cormorant text-2xl text-[#3D4A3A]">{t('tartaryBuckwheatTea.header.shipping')}</a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="font-cormorant text-2xl text-[#3D4A3A]">{t('tartaryBuckwheatTea.header.faq')}</a>

          {/* Mobile Language Selector */}
          <div className="flex flex-col gap-2 items-center">
            <span className="text-sm text-gray-600 font-medium">Language:</span>
            {SUPPORTED_LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  changeLanguage(lang.code);
                  setMobileMenuOpen(false);
                }}
                className={`px-6 py-2 rounded-full transition ${
                  i18n.language === lang.code
                    ? 'bg-[#3D4A3A] text-white'
                    : 'bg-white border border-[#3D4A3A]/20 text-[#3D4A3A] hover:bg-gray-50'
                }`}
              >
                {lang.nativeName}
              </button>
            ))}
          </div>
        </nav>
      )}

      <main>
      {/* Hero Section */}
      <section id="hero" className="relative py-24 md:py-32 bg-gradient-to-b from-[#FAF8F5] to-[#F5F1EB] overflow-hidden">
        <div className="absolute top-[-50%] right-[-20%] w-[70%] h-[150%] bg-gradient-radial from-[#E8DFD0]/40 to-transparent opacity-40 pointer-events-none"></div>

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div className="fade-in-up order-2 md:order-1">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] uppercase text-[#6B7B5E] mb-4">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
                {t('tartaryBuckwheatTea.hero.badge')}
              </span>

              <h1 className="font-cormorant text-5xl md:text-6xl lg:text-7xl font-medium text-[#3D4A3A] mb-6 leading-tight tracking-tight">
                {t('tartaryBuckwheatTea.hero.title')}
              </h1>

              <p className="text-lg text-gray-600 mb-8 max-w-md leading-relaxed">
                {t('tartaryBuckwheatTea.hero.subtitle')}
              </p>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-10">
                <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-[#3D4A3A]/10 rounded-full text-sm text-gray-600 shadow-sm">
                  <svg className="w-3.5 h-3.5 text-[#8A9A7D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 6v6l4 2"/>
                  </svg>
                  {t('tartaryBuckwheatTea.hero.badges.caffeineFree')}
                </span>
                <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-[#3D4A3A]/10 rounded-full text-sm text-gray-600 shadow-sm">
                  <svg className="w-3.5 h-3.5 text-[#8A9A7D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 8c0-5-7-5-7 0 0 3 7 3 7 8 0 5-7 5-7 0"/>
                  </svg>
                  {t('tartaryBuckwheatTea.hero.badges.roastedNutty')}
                </span>
                <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-[#3D4A3A]/10 rounded-full text-sm text-gray-600 shadow-sm">
                  <svg className="w-3.5 h-3.5 text-[#8A9A7D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                  </svg>
                  {t('tartaryBuckwheatTea.hero.badges.pack100g')}
                </span>
              </div>

              {/* Purchase Box */}
              <div className="bg-white p-6 rounded-2xl shadow-md max-w-md border border-[#3D4A3A]/10">
                <div className="flex items-baseline gap-4 mb-6">
                  <span className="font-dm-sans text-4xl font-medium text-[#3D4A3A]">€{(price * quantity).toFixed(2)}</span>
                  <span className="text-sm text-gray-500">{t('tartaryBuckwheatTea.hero.price.inclVAT')}</span>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <label htmlFor="quantity-input" className="text-sm text-gray-600">{t('tartaryBuckwheatTea.hero.quantity')}</label>
                  <div className="flex items-center border-[1.5px] border-[#3D4A3A]/10 rounded-xl overflow-hidden">
                    <button
                      onClick={() => updateQuantity(-1)}
                      className="w-10 h-10 flex items-center justify-center text-xl text-[#3D4A3A] hover:bg-[#F5F1EB] transition"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <input
                      id="quantity-input"
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, Math.min(10, parseInt(e.target.value) || 1)))}
                      className="w-12 h-10 text-center border-x-[1.5px] border-[#3D4A3A]/10 focus:outline-none"
                      aria-label="Quantity"
                      min="1"
                      max="10"
                    />
                    <button
                      onClick={() => updateQuantity(1)}
                      className="w-10 h-10 flex items-center justify-center text-xl text-[#3D4A3A] hover:bg-[#F5F1EB] transition"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="w-full bg-[#3D4A3A] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#4A5A47] transition shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="9" cy="21" r="1"/>
                    <circle cx="20" cy="21" r="1"/>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                  </svg>
                  {t('tartaryBuckwheatTea.hero.addToCart')}
                </button>
              </div>
            </div>

            {/* Product Image */}
            <div className="fade-in-up delay-2 order-1 md:order-2">
              <div className="relative aspect-[4/5] bg-gradient-to-br from-[#FDF9F3] to-[#E8DFD0] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/tartarybuckheattea.webp"
                  alt="Organic Tartary Buckwheat Tea"
                  className="w-full h-full object-cover"
                  width="819"
                  height="1024"
                  fetchpriority="high"
                  loading="eager"
                  decoding="async"
                />
                <div className="absolute bottom-6 left-6 bg-white px-4 py-2 rounded-xl text-sm font-medium text-[#3D4A3A] shadow-md flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-[#C4A35A]" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                  {t('tartaryBuckwheatTea.hero.premiumQuality')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Row */}
      <section className="bg-white border-y border-[#3D4A3A]/10 py-8">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <svg className="w-5 h-5 text-[#8A9A7D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <path d="M9 12l2 2 4-4"/>
              </svg>
              {t('tartaryBuckwheatTea.trustRow.secureCheckout')}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <svg className="w-5 h-5 text-[#8A9A7D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                <line x1="1" y1="10" x2="23" y2="10"/>
              </svg>
              {t('tartaryBuckwheatTea.trustRow.payWithKlarna')}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <svg className="w-5 h-5 text-[#8A9A7D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="2" y1="12" x2="22" y2="12"/>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
              {t('tartaryBuckwheatTea.trustRow.euWideShipping')}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 md:py-32">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal">
            <span className="text-xs font-semibold tracking-[0.1em] uppercase text-[#6B7B5E] mb-4 block">
              {t('tartaryBuckwheatTea.benefits.label')}
            </span>
            <h2 className="font-cormorant text-4xl md:text-5xl font-medium text-[#3D4A3A] mb-4">
              {t('tartaryBuckwheatTea.benefits.title')}
            </h2>
            <p className="text-lg text-gray-600">
              {t('tartaryBuckwheatTea.benefits.subtitle')}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: (
                  <>
                    <path d="M17 8h1a4 4 0 1 1 0 8h-1"/>
                    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>
                    <line x1="6" y1="2" x2="6" y2="4"/>
                    <line x1="10" y1="2" x2="10" y2="4"/>
                    <line x1="14" y1="2" x2="14" y2="4"/>
                  </>
                ),
                titleKey: 'tartaryBuckwheatTea.benefits.cards.caffeineFree.title',
                descKey: 'tartaryBuckwheatTea.benefits.cards.caffeineFree.description'
              },
              {
                icon: (
                  <>
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </>
                ),
                titleKey: 'tartaryBuckwheatTea.benefits.cards.mindfulMoments.title',
                descKey: 'tartaryBuckwheatTea.benefits.cards.mindfulMoments.description'
              },
              {
                icon: (
                  <>
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
                  </>
                ),
                titleKey: 'tartaryBuckwheatTea.benefits.cards.naturallyNourishing.title',
                descKey: 'tartaryBuckwheatTea.benefits.cards.naturallyNourishing.description'
              },
              {
                icon: (
                  <>
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </>
                ),
                titleKey: 'tartaryBuckwheatTea.benefits.cards.glutenFree.title',
                descKey: 'tartaryBuckwheatTea.benefits.cards.glutenFree.description'
              }
            ].map((benefit, i) => (
              <div key={i} className="reveal bg-white p-6 rounded-2xl shadow-sm border border-[#3D4A3A]/10 hover:shadow-md hover:-translate-y-1 transition">
                <div className="w-12 h-12 bg-[#F5F1EB] rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-[#3D4A3A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {benefit.icon}
                  </svg>
                </div>
                <h3 className="font-cormorant text-xl font-medium text-[#3D4A3A] mb-2">{t(benefit.titleKey)}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{t(benefit.descKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Taste Section */}
      <section id="taste" className="py-20 md:py-32 bg-[#F5F1EB]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="reveal aspect-square rounded-3xl overflow-hidden shadow-xl">
              <img
                src="/Tartarybuckwheat.webp"
                alt="Tartary Buckwheat Tea"
                className="w-full h-full object-cover"
                width="1024"
                height="1024"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="reveal">
              <span className="text-xs font-semibold tracking-[0.1em] uppercase text-[#6B7B5E] mb-4 block">
                {t('tartaryBuckwheatTea.taste.label')}
              </span>
              <h2 className="font-cormorant text-4xl md:text-5xl font-medium text-[#3D4A3A] mb-6">
                {t('tartaryBuckwheatTea.taste.title')}
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {t('tartaryBuckwheatTea.taste.description')}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  { emoji: "🌾", textKey: "tartaryBuckwheatTea.taste.notes.roastedGrain" },
                  { emoji: "🍯", textKey: "tartaryBuckwheatTea.taste.notes.honeyUndertones" },
                  { emoji: "🥜", textKey: "tartaryBuckwheatTea.taste.notes.nuttyFinish" },
                  { emoji: "🍂", textKey: "tartaryBuckwheatTea.taste.notes.earthyWarmth" }
                ].map((note, i) => (
                  <span key={i} className="px-4 py-2 bg-[#F5F1EB] border border-[#3D4A3A]/10 rounded-full text-sm text-[#3D4A3A] flex items-center gap-2">
                    <span>{note.emoji}</span>
                    <span>{t(note.textKey)}</span>
                  </span>
                ))}
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.05em] uppercase text-gray-600 mb-4">
                  {t('tartaryBuckwheatTea.taste.servingSuggestions.label')}
                </p>
                <div className="space-y-3">
                  {[
                    {
                      icon: (
                        <>
                          <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
                          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
                        </>
                      ),
                      textKey: "tartaryBuckwheatTea.taste.servingSuggestions.hot"
                    },
                    {
                      icon: (
                        <>
                          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
                        </>
                      ),
                      textKey: "tartaryBuckwheatTea.taste.servingSuggestions.iced"
                    },
                    {
                      icon: (
                        <>
                          <circle cx="12" cy="12" r="10"/>
                          <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                          <line x1="9" y1="9" x2="9.01" y2="9"/>
                          <line x1="15" y1="9" x2="15.01" y2="9"/>
                        </>
                      ),
                      textKey: "tartaryBuckwheatTea.taste.servingSuggestions.withHoney"
                    }
                  ].map((serving, i) => (
                    <div key={i} className="flex items-center gap-3 text-gray-600">
                      <svg className="w-5 h-5 text-[#8A9A7D] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        {serving.icon}
                      </svg>
                      <span className="text-sm">{t(serving.textKey)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Brew */}
      <section id="brew" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal">
            <span className="text-xs font-semibold tracking-[0.1em] uppercase text-[#6B7B5E] mb-4 block">
              {t('tartaryBuckwheatTea.howToBrew.label')}
            </span>
            <h2 className="font-cormorant text-4xl md:text-5xl font-medium text-[#3D4A3A] mb-4">
              {t('tartaryBuckwheatTea.howToBrew.title')}
            </h2>
            <p className="text-lg text-gray-600">
              {t('tartaryBuckwheatTea.howToBrew.subtitle')}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {[
              {
                num: "1",
                titleKey: "tartaryBuckwheatTea.howToBrew.steps.measure.title",
                descKey: "tartaryBuckwheatTea.howToBrew.steps.measure.description",
                icon: (
                  <>
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                  </>
                )
              },
              {
                num: "2",
                titleKey: "tartaryBuckwheatTea.howToBrew.steps.heatWater.title",
                descKey: "tartaryBuckwheatTea.howToBrew.steps.heatWater.description",
                icon: (
                  <>
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
                  </>
                )
              },
              {
                num: "3",
                titleKey: "tartaryBuckwheatTea.howToBrew.steps.steep.title",
                descKey: "tartaryBuckwheatTea.howToBrew.steps.steep.description",
                icon: (
                  <>
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </>
                )
              },
              {
                num: "4",
                titleKey: "tartaryBuckwheatTea.howToBrew.steps.enjoy.title",
                descKey: "tartaryBuckwheatTea.howToBrew.steps.enjoy.description",
                icon: (
                  <>
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
                    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
                  </>
                )
              }
            ].map((step, i) => (
              <div key={i} className="reveal bg-white p-6 rounded-2xl shadow-sm border border-[#3D4A3A]/10 text-center relative">
                <div className="absolute top-4 left-4 w-7 h-7 bg-[#3D4A3A] text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  {step.num}
                </div>
                <div className="w-14 h-14 bg-[#F5F1EB] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-7 h-7 text-[#3D4A3A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {step.icon}
                  </svg>
                </div>
                <h3 className="font-cormorant text-lg font-medium text-[#3D4A3A] mb-2">{t(step.titleKey)}</h3>
                <p className="text-sm text-gray-600">{t(step.descKey)}</p>
              </div>
            ))}
          </div>

          <div className="reveal bg-[#FDF9F3] border border-dashed border-[#C9B99A] rounded-xl p-6 flex items-start gap-4">
            <svg className="w-5 h-5 text-[#C4A35A] flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="16" x2="12" y2="12"/>
              <line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong className="text-[#3D4A3A]">{t('tartaryBuckwheatTea.howToBrew.proTip.label')}</strong> {t('tartaryBuckwheatTea.howToBrew.proTip.text')}
            </p>
          </div>
        </div>
      </section>

      {/* Shipping Section */}
      <section id="shipping" className="py-20 md:py-32 bg-[#F5F1EB]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal">
            <span className="text-xs font-semibold tracking-[0.1em] uppercase text-[#6B7B5E] mb-4 block">
              {t('tartaryBuckwheatTea.shipping.label')}
            </span>
            <h2 className="font-cormorant text-4xl md:text-5xl font-medium text-[#3D4A3A] mb-4">
              {t('tartaryBuckwheatTea.shipping.title')}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: (
                  <>
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="2" y1="12" x2="22" y2="12"/>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                  </>
                ),
                titleKey: "tartaryBuckwheatTea.shipping.cards.europeWide.title",
                descKey: "tartaryBuckwheatTea.shipping.cards.europeWide.description"
              },
              {
                icon: (
                  <>
                    <rect x="1" y="3" width="15" height="13"/>
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                    <circle cx="5.5" cy="18.5" r="2.5"/>
                    <circle cx="18.5" cy="18.5" r="2.5"/>
                  </>
                ),
                titleKey: "tartaryBuckwheatTea.shipping.cards.tracked.title",
                descKey: "tartaryBuckwheatTea.shipping.cards.tracked.description"
              },
              {
                icon: (
                  <>
                    <polyline points="23 4 23 10 17 10"/>
                    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
                  </>
                ),
                titleKey: "tartaryBuckwheatTea.shipping.cards.easyReturns.title",
                descKey: "tartaryBuckwheatTea.shipping.cards.easyReturns.description"
              }
            ].map((item, i) => (
              <div key={i} className="reveal bg-white p-8 rounded-2xl shadow-sm border border-[#3D4A3A]/10 text-center">
                <svg className="w-10 h-10 text-[#8A9A7D] mx-auto mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {item.icon}
                </svg>
                <h3 className="font-cormorant text-xl font-medium text-[#3D4A3A] mb-2">{t(item.titleKey)}</h3>
                <p className="text-sm text-gray-600">{t(item.descKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-12 reveal">
            <span className="text-xs font-semibold tracking-[0.1em] uppercase text-[#6B7B5E] mb-2 block">
              {t('tartaryBuckwheatTea.faq.label')}
            </span>
            <h2 className="font-cormorant text-4xl md:text-5xl font-medium text-[#3D4A3A]">
              {t('tartaryBuckwheatTea.faq.title')}
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="reveal bg-white border border-[#3D4A3A]/10 rounded-xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-[#F5F1EB] transition-colors"
                  aria-expanded={activeFaq === i}
                  aria-label={`${activeFaq === i ? 'Collapse' : 'Expand'} FAQ: ${t(faq.qKey)}`}
                >
                  <span className="font-medium text-[#3D4A3A]">{t(faq.qKey)}</span>
                  <svg
                    className={`w-5 h-5 text-[#8A9A7D] flex-shrink-0 transition-transform duration-300 ${activeFaq === i ? 'rotate-180' : ''}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${activeFaq === i ? 'max-h-64' : 'max-h-0'}`}
                >
                  <div className="px-6 pb-4">
                    <p className="text-[#5A5A5A] leading-relaxed">{t(faq.aKey)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-20 md:py-32 bg-[#F5F1EB] text-center">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="reveal">
            <span className="text-xs font-semibold tracking-[0.1em] uppercase text-[#8A7A5E] mb-4 block">
              {t('tartaryBuckwheatTea.finalCta.label')}
            </span>
            <h2 className="font-cormorant text-4xl md:text-5xl font-medium text-[#3D4A3A] mb-4">
              {t('tartaryBuckwheatTea.finalCta.title')}
            </h2>
            <p className="text-gray-600 mb-8">
              {t('tartaryBuckwheatTea.finalCta.description')}
            </p>
            <div className="font-dm-sans text-5xl font-medium text-[#3D4A3A] mb-8">
              €{(price * quantity).toFixed(2)}
            </div>
            <button
              onClick={handleAddToCart}
              className="bg-[#3D4A3A] text-white px-12 py-4 rounded-full text-lg font-medium hover:bg-[#4A5A47] transition inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"/>
                <circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              {t('tartaryBuckwheatTea.finalCta.addToCart')}
            </button>
            <p className="mt-6 text-sm text-gray-500">
              {t('tartaryBuckwheatTea.finalCta.shippingInfo')}
            </p>
          </div>
        </div>
      </section>
      </main>

      <Footer />
    </div>
  );
};

export default TartaryBuckwheatTea;
