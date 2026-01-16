import { useState, useEffect, useMemo, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ShippingInfo from "../components/ShippingInfo.jsx";
import KlarnaCheckoutModal from "../components/KlarnaCheckoutModal.jsx";
import TruckDeliveryButton from "../components/TruckDeliveryButton.jsx";
import Footer from "../components/Footer.jsx";
import { ShippingSelector } from "../components/ShippingSelector.jsx";
import {
  calculateShipping,
  calculateWeight,
  formatPrice,
  SHIPPING_RATES
} from "../config/shippingConfig.js";
import {
  sanitizeName,
  sanitizeEmail,
  sanitizePhone,
  sanitizeAddress,
  sanitizeCity,
  sanitizePostalCode,
} from "../utils/sanitize.js";
import { formatKlarnaOrderData } from "../services/klarnaService.js";

// ============================================
// COLOR THEMES - 5 OPTIONS
// ============================================
const colorThemes = {
  nordic: {
    name: "Nordic",
    bg: "#FAF8F5",
    bgWarm: "#F5F1EB",
    bgCard: "#FFFFFF",
    primary: "#3D4A3A",
    primaryHover: "#4A5A47",
    accent: "#4A5A47",
    sage: "#8A9A7D",
    beige: "#E8DFD0",
    beigeLight: "#FDF9F3",
    text: "#3D4A3A",
    textSoft: "#5A5A5A",
    textMuted: "#6B6B6B",
    border: "rgba(61, 74, 58, 0.1)",
    gold: "#C4A35A",
  },
  terracotta: {
    name: "Terracotta",
    bg: "#FDF8F4",
    bgWarm: "#F9F0E8",
    bgCard: "#FFFFFF",
    primary: "#B85C38",
    primaryHover: "#C96D49",
    accent: "#D4916A",
    sage: "#E5B299",
    beige: "#F0DDD0",
    beigeLight: "#FDF5EF",
    text: "#5D3A2E",
    textSoft: "#7A5548",
    textMuted: "#A08078",
    border: "rgba(184, 92, 56, 0.12)",
    gold: "#D4916A",
  },
  ocean: {
    name: "Ocean",
    bg: "#F5F9FA",
    bgWarm: "#E8F1F4",
    bgCard: "#FFFFFF",
    primary: "#2C5F6E",
    primaryHover: "#3A7385",
    accent: "#4A8FA3",
    sage: "#7BB5C4",
    beige: "#C5DDE5",
    beigeLight: "#EDF5F8",
    text: "#1E4A57",
    textSoft: "#456A75",
    textMuted: "#7A9CA8",
    border: "rgba(44, 95, 110, 0.1)",
    gold: "#D4A854",
  },
  midnight: {
    name: "Midnight",
    bg: "#1A1A2E",
    bgWarm: "#16213E",
    bgCard: "#252540",
    primary: "#E8C872",
    primaryHover: "#F0D890",
    accent: "#B8A04A",
    sage: "#8A8A6A",
    beige: "#3A3A50",
    beigeLight: "#2A2A40",
    text: "#F5F5F0",
    textSoft: "#C5C5B8",
    textMuted: "#8A8A80",
    border: "rgba(232, 200, 114, 0.15)",
    gold: "#E8C872",
  },
  rose: {
    name: "Rose",
    bg: "#FDF7F8",
    bgWarm: "#F9EDEF",
    bgCard: "#FFFFFF",
    primary: "#8B4A5E",
    primaryHover: "#A05A70",
    accent: "#C48B9F",
    sage: "#D4A5B5",
    beige: "#F0D5DD",
    beigeLight: "#FBF0F3",
    text: "#5A3040",
    textSoft: "#7A5060",
    textMuted: "#A08090",
    border: "rgba(139, 74, 94, 0.1)",
    gold: "#D4A870",
  },
};

// Custom SVG Icons
const Icons = {
  Plus: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <line x1="12" y1="5" x2="12" y2="19"/>
      <line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  ),
  Minus: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  ),
  Check: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  CreditCard: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
      <line x1="1" y1="10" x2="23" y2="10"/>
    </svg>
  ),
  Shield: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  ),
  Package: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
      <line x1="12" y1="22.08" x2="12" y2="12"/>
    </svg>
  ),
  Truck: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <rect x="1" y="3" width="15" height="13"/>
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
      <circle cx="5.5" cy="18.5" r="2.5"/>
      <circle cx="18.5" cy="18.5" r="2.5"/>
    </svg>
  ),
  Globe: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <circle cx="12" cy="12" r="10"/>
      <line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  ),
  Info: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="16" x2="12" y2="12"/>
      <line x1="12" y1="8" x2="12.01" y2="8"/>
    </svg>
  ),
  Lock: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  ),
  Leaf: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
    </svg>
  ),
  Palette: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <circle cx="13.5" cy="6.5" r="0.5" fill="currentColor"/>
      <circle cx="17.5" cy="10.5" r="0.5" fill="currentColor"/>
      <circle cx="8.5" cy="7.5" r="0.5" fill="currentColor"/>
      <circle cx="6.5" cy="12.5" r="0.5" fill="currentColor"/>
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z"/>
    </svg>
  ),
  Back: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path d="M19 12H5M12 19l-7-7 7-7"/>
    </svg>
  ),
  Home: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  Language: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <circle cx="12" cy="12" r="10"/>
      <line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  ),
};

// Helper function to get country-specific placeholders
const getCountryPlaceholders = (countryCode) => {
  const placeholders = {
    FI: { phone: '+358 40 123 4567', postalCode: '00100' },
    SE: { phone: '+46 70 123 4567', postalCode: '123 45' },
    DK: { phone: '+45 12 34 56 78', postalCode: '1234' },
    NO: { phone: '+47 123 45 678', postalCode: '0123' },
    EE: { phone: '+372 5123 4567', postalCode: '10111' },
    LV: { phone: '+371 2123 4567', postalCode: 'LV-1010' },
    LT: { phone: '+370 612 34567', postalCode: 'LT-01234' },
    DE: { phone: '+49 151 12345678', postalCode: '10115' },
    NL: { phone: '+31 6 12345678', postalCode: '1011 AB' },
    BE: { phone: '+32 470 12 34 56', postalCode: '1000' },
    FR: { phone: '+33 6 12 34 56 78', postalCode: '75001' },
    GB: { phone: '+44 7123 456789', postalCode: 'SW1A 1AA' },
    default: { phone: '+358 40 123 4567', postalCode: '00100' }
  };
  return placeholders[countryCode] || placeholders.default;
};

const TartaryBuckwheatTeaPayment = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  // Theme State
  const [currentTheme, setCurrentTheme] = useState("nordic");
  const [showThemePicker, setShowThemePicker] = useState(false);
  const theme = colorThemes[currentTheme];

  const initialQuantity = location.state?.quantity || 1;
  const [quantity, setQuantity] = useState(initialQuantity);

  // New shipping state - using country code and delivery type
  const [selectedCountry, setSelectedCountry] = useState("FI");
  const [selectedDeliveryType, setSelectedDeliveryType] = useState("pickup");
  const [shippingData, setShippingData] = useState(null);

  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [showShippingInfo, setShowShippingInfo] = useState(false);
  const [showKlarnaModal, setShowKlarnaModal] = useState(false);
  const [klarnaOrderData, setKlarnaOrderData] = useState(null);
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    phone: "",
  });

  const productPrice = 11.90;

  // Get country-specific placeholders
  const placeholders = getCountryPlaceholders(selectedCountry);

  // Calculate shipping whenever country, quantity, or delivery type changes
  const shippingCalc = useMemo(() => {
    return calculateShipping(selectedCountry, quantity, selectedDeliveryType);
  }, [selectedCountry, quantity, selectedDeliveryType]);

  // Shipping cost from calculation
  const shippingCost = shippingCalc?.totalPrice || 0;

  // Totals
  const productTotal = Number((productPrice * quantity).toFixed(2));
  const totalPrice = Number((productTotal + shippingCost).toFixed(2));
  const weightKg = calculateWeight(quantity);

  // Callback when shipping is calculated
  const handleShippingCalculated = useCallback((calc) => {
    setShippingData(calc);
  }, []);

  const handlePayment = async () => {
    setIsProcessingPayment(true);
    try {
      const orderData = formatKlarnaOrderData({
        product: {
          id: 'BUCKWHEAT_TEA_001',
          name: 'Tartary Buckwheat Tea (100g)',
          price: productPrice
        },
        quantity,
        shippingCost,
        shippingMethod: shippingCalc?.serviceName || 'Standard',
        customerInfo,
        country: shippingCalc?.countryName || selectedCountry
      });
      setKlarnaOrderData(orderData);
      setShowKlarnaModal(true);
    } catch (error) {
      console.error('Payment initialization error:', error);
      alert(t('payment.alert.initializeFailed'));
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const handleKlarnaSuccess = (orderId) => {
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
      navigate(`/confirmation?klarna_order_id=${orderId}`);
    }, 2000);
  };

  const handleKlarnaError = (error) => {
    alert(t('payment.alert.paymentFailed', { error }));
  };

  const isFormValid = () => {
    return (
      customerInfo.name &&
      customerInfo.email &&
      customerInfo.address &&
      customerInfo.city &&
      customerInfo.postalCode &&
      customerInfo.phone &&
      selectedCountry &&
      shippingCost > 0
    );
  };

  useEffect(() => {
    document.title = "Secure Checkout | Minikauppa";

    // Set canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', 'https://minikauppa.fi/tartary-buckwheat-tea-payment');

    // Cleanup: restore homepage canonical on unmount
    return () => {
      const canonicalLink = document.querySelector('link[rel="canonical"]');
      if (canonicalLink) {
        canonicalLink.setAttribute('href', 'https://minikauppa.fi/');
      }
    };
  }, []);

  // Theme color preview circles
  const themeColors = {
    nordic: "#3D4A3A",
    terracotta: "#B85C38",
    ocean: "#2C5F6E",
    midnight: "#E8C872",
    rose: "#8B4A5E",
  };

  const countryData = SHIPPING_RATES[selectedCountry];

  return (
    <div
      className="min-h-screen transition-colors duration-500"
      style={{
        backgroundColor: theme.bg,
        fontFamily: "'DM Sans', -apple-system, sans-serif"
      }}
    >
      {/* Dynamic CSS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=DM+Sans:wght@400;500;600&display=swap');

        .font-serif {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }

        .btn-primary {
          background: ${theme.primary};
          color: ${currentTheme === 'midnight' ? '#1A1A2E' : 'white'};
          transition: all 0.25s ease;
        }

        .btn-primary:hover:not(:disabled) {
          background: ${theme.primaryHover};
          transform: translateY(-2px);
          box-shadow: 0 8px 32px ${theme.primary}25;
        }

        .btn-primary:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .input-nordic {
          border: 1.5px solid ${theme.border};
          background: ${theme.bgCard};
          color: ${theme.text};
          transition: all 0.2s ease;
        }

        .input-nordic:focus {
          outline: none;
          border-color: ${theme.sage};
          box-shadow: 0 0 0 3px ${theme.sage}20;
        }

        .input-nordic::placeholder {
          color: ${theme.textMuted};
        }

        .card-nordic {
          background: ${theme.bgCard};
          border: 1px solid ${theme.border};
          box-shadow: 0 4px 16px ${theme.primary}08;
        }

        .badge-nordic {
          background: ${theme.bgWarm};
          color: ${theme.text};
          border: 1px solid ${theme.border};
        }

        .theme-dot {
          transition: all 0.2s ease;
        }

        .theme-dot:hover {
          transform: scale(1.2);
        }

        .theme-dot.active {
          transform: scale(1.15);
          box-shadow: 0 0 0 3px ${theme.bg}, 0 0 0 5px currentColor;
        }

        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .notification-enter {
          animation: slideIn 0.3s ease forwards;
        }
      `}</style>

      {/* Navbar */}
      <nav
        className="sticky top-0 z-50 backdrop-blur-xl border-b transition-colors duration-500"
        style={{
          backgroundColor: `${theme.bg}F0`,
          borderColor: theme.border
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Left Side */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 px-4 py-2 rounded-full transition-all hover:shadow-md"
                style={{
                  backgroundColor: theme.bgCard,
                  color: theme.text,
                  border: `1px solid ${theme.border}`
                }}
              >
                <Icons.Back />
                <span className="text-sm font-medium">{t('payment.back')}</span>
              </button>
              <button
                onClick={() => navigate('/')}
                className="flex items-center gap-2 px-4 py-2 rounded-full transition-all hover:shadow-md"
                style={{
                  backgroundColor: theme.bgCard,
                  color: theme.text,
                  border: `1px solid ${theme.border}`
                }}
              >
                <Icons.Home />
                <span className="text-sm font-medium">{t('payment.home')}</span>
              </button>
            </div>

            {/* Center - Theme Picker */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <button
                  onClick={() => setShowThemePicker(!showThemePicker)}
                  className="flex items-center gap-2 px-4 py-2 rounded-full transition-all hover:shadow-md"
                  style={{
                    backgroundColor: theme.bgCard,
                    color: theme.text,
                    border: `1px solid ${theme.border}`
                  }}
                >
                  <Icons.Palette />
                  <span className="text-sm font-medium hidden sm:inline">{t('payment.theme')}</span>
                  <div
                    className="w-4 h-4 rounded-full ml-1"
                    style={{ backgroundColor: theme.primary }}
                  />
                </button>

                {showThemePicker && (
                  <div
                    className="absolute top-full mt-2 left-1/2 -translate-x-1/2 p-4 rounded-2xl shadow-2xl z-50"
                    style={{
                      backgroundColor: theme.bgCard,
                      border: `1px solid ${theme.border}`
                    }}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider mb-3 text-center" style={{ color: theme.textMuted }}>
                      {t('payment.selectTheme')}
                    </p>
                    <div className="flex gap-3">
                      {Object.entries(colorThemes).map(([key, t]) => (
                        <button
                          key={key}
                          onClick={() => {
                            setCurrentTheme(key);
                            setShowThemePicker(false);
                          }}
                          className={`theme-dot w-10 h-10 rounded-full flex items-center justify-center ${currentTheme === key ? 'active' : ''}`}
                          style={{
                            backgroundColor: themeColors[key],
                            color: themeColors[key]
                          }}
                          title={t.name}
                        >
                          {currentTheme === key && (
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke={key === 'midnight' ? '#1A1A2E' : 'white'} strokeWidth="3">
                              <polyline points="20 6 9 17 4 12"/>
                            </svg>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side - Empty for balance */}
            <div className="flex items-center gap-2">
              {/* Language selector removed - users set language on main page */}
            </div>
          </div>
        </div>
      </nav>

      {/* Top Trust Bar */}
      <div
        className="py-2.5 text-center text-sm transition-colors duration-500"
        style={{
          backgroundColor: theme.primary,
          color: currentTheme === 'midnight' ? '#1A1A2E' : 'white'
        }}
      >
        <span className="opacity-90">{t('payment.secureCheckout')}</span>
        <span className="mx-3 opacity-40">•</span>
        <span className="opacity-90">{t('tartaryBuckwheatTea.topBar.safePaymentWithKlarna')}</span>
      </div>

      {/* Success Notification */}
      {showNotification && (
        <div className="fixed top-20 right-4 z-50 notification-enter">
          <div className="card-nordic rounded-2xl p-4 flex items-center gap-3 max-w-sm">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: theme.primary }}
            >
              <Icons.Check />
            </div>
            <div>
              <p className="font-semibold" style={{ color: theme.text }}>{t('payment.paymentReceived')}</p>
              <p className="text-sm" style={{ color: theme.textSoft }}>{t('payment.orderProcessing')}</p>
            </div>
          </div>
        </div>
      )}

      {/* Shipping Info Modal */}
      <ShippingInfo
        isOpen={showShippingInfo}
        onClose={() => setShowShippingInfo(false)}
      />

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        {/* Page Header */}
        <div className="text-center mb-10">
          <span
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: theme.accent }}
          >
            {t('payment.secureCheckout')}
          </span>
          <h1
            className="font-serif text-3xl md:text-4xl mt-2"
            style={{ color: theme.text }}
          >
            {t('payment.completeOrder')}
          </h1>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Order Summary - Left Side */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            <div className="card-nordic rounded-2xl overflow-hidden sticky top-24">
              {/* Product Image */}
              <div
                className="p-6 transition-colors duration-500"
                style={{ background: `linear-gradient(145deg, ${theme.beigeLight} 0%, ${theme.beige} 100%)` }}
              >
                <div className="flex items-center justify-center h-48">
                  <img
                    src="/tartarybuckheattea.webp"
                    alt="Tartary Buckwheat Tea"
                    width="144"
                    height="144"
                    fetchpriority="high"
                    loading="eager"
                    decoding="async"
                    className="w-36 h-36 object-cover rounded-xl shadow-lg"
                  />
                </div>
                <div className="flex justify-center mt-4">
                  <span className="badge-nordic px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                    <Icons.Leaf />
                    {t('payment.productBadge')}
                  </span>
                </div>
              </div>

              {/* Product Details */}
              <div className="p-6">
                <h2 className="font-serif text-xl" style={{ color: theme.text }}>
                  {t('payment.productTitle')}
                </h2>
                <p className="text-sm mt-1" style={{ color: theme.textSoft }}>
                  {t('payment.productSubtitle')} • 100g {t('payment.perPackage')}
                </p>

                {/* Quantity Selector */}
                <div
                  className="flex items-center justify-between mt-6 pb-6"
                  style={{ borderBottom: `1px solid ${theme.border}` }}
                >
                  <span className="text-sm font-medium" style={{ color: theme.textSoft }}>{t('payment.quantity')}</span>
                  <div
                    className="flex items-center gap-1 rounded-xl overflow-hidden"
                    style={{ border: `1.5px solid ${theme.border}` }}
                  >
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 flex items-center justify-center transition-colors"
                      style={{ color: theme.text }}
                      aria-label="Decrease quantity"
                    >
                      <Icons.Minus />
                    </button>
                    <span className="w-12 text-center font-semibold" style={{ color: theme.text }}>
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(99, quantity + 1))}
                      className="w-10 h-10 flex items-center justify-center transition-colors"
                      style={{ color: theme.text }}
                      aria-label="Increase quantity"
                    >
                      <Icons.Plus />
                    </button>
                  </div>
                </div>

                {/* Weight Info */}
                <div
                  className="flex items-center justify-between py-3 text-sm"
                  style={{ borderBottom: `1px solid ${theme.border}` }}
                >
                  <span className="flex items-center gap-2" style={{ color: theme.textSoft }}>
                    <Icons.Package />
                    {t('payment.totalWeight')}
                  </span>
                  <span style={{ color: theme.text }}>{weightKg.toFixed(1)} kg</span>
                </div>

                {/* Price Summary */}
                <div className="mt-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span style={{ color: theme.textSoft }}>{t('payment.subtotal')} ({quantity} × €{productPrice.toFixed(2)})</span>
                    <span style={{ color: theme.text }}>€{productTotal.toFixed(2)}</span>
                  </div>
                  {shippingCost > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="flex items-center gap-1" style={{ color: theme.textSoft }}>
                        {t('payment.shipping')}
                        <span className="text-xs">({countryData?.flag} {shippingCalc?.serviceName})</span>
                      </span>
                      <span style={{ color: theme.text }}>€{shippingCost.toFixed(2)}</span>
                    </div>
                  )}
                  <div
                    className="flex justify-between pt-3 text-lg font-semibold"
                    style={{ borderTop: `1px solid ${theme.border}` }}
                  >
                    <span style={{ color: theme.text }}>{t('payment.total')}</span>
                    <span className="font-serif text-2xl" style={{ color: theme.text }}>
                      €{totalPrice.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-xs text-center" style={{ color: theme.textMuted }}>{t('payment.inclVAT')}</p>
                </div>

                {/* Trust Badges */}
                <div
                  className="mt-6 pt-6 flex justify-center gap-6"
                  style={{ borderTop: `1px solid ${theme.border}` }}
                >
                  <div className="flex items-center gap-1 text-xs" style={{ color: theme.accent }}>
                    <Icons.Lock />
                    <span>{t('payment.secure')}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs" style={{ color: theme.accent }}>
                    <Icons.Truck />
                    <span>{t('payment.tracked')}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs" style={{ color: theme.accent }}>
                    <Icons.Globe />
                    <span>{t('payment.euShipping')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Checkout Form - Right Side */}
          <div className="lg:col-span-3 order-1 lg:order-2">
            <div className="card-nordic rounded-2xl p-6 md:p-8">
              {/* Section 1: Customer Info */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: theme.bgWarm }}
                  >
                    <span className="font-serif font-semibold" style={{ color: theme.text }}>1</span>
                  </div>
                  <h3 className="font-serif text-xl" style={{ color: theme.text }}>
                    {t('payment.customerInfo')}
                  </h3>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: theme.textSoft }}>
                      {t('payment.fullName')} *
                    </label>
                    <input
                      type="text"
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, name: sanitizeName(e.target.value) })}
                      placeholder={t('payment.fullNamePlaceholder')}
                      className="w-full px-4 py-3 rounded-xl input-nordic"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: theme.textSoft }}>
                      {t('payment.email')} *
                    </label>
                    <input
                      type="email"
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, email: sanitizeEmail(e.target.value) })}
                      placeholder={t('payment.emailPlaceholder')}
                      className="w-full px-4 py-3 rounded-xl input-nordic"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2" style={{ color: theme.textSoft }}>
                      {t('payment.address')} *
                    </label>
                    <input
                      type="text"
                      value={customerInfo.address}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, address: sanitizeAddress(e.target.value) })}
                      placeholder={t('payment.addressPlaceholder')}
                      className="w-full px-4 py-3 rounded-xl input-nordic"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: theme.textSoft }}>
                      {t('payment.city')} *
                    </label>
                    <input
                      type="text"
                      value={customerInfo.city}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, city: sanitizeCity(e.target.value) })}
                      placeholder={t('payment.cityPlaceholder')}
                      className="w-full px-4 py-3 rounded-xl input-nordic"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: theme.textSoft }}>
                      {t('payment.postalCode')} *
                    </label>
                    <input
                      type="text"
                      value={customerInfo.postalCode}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, postalCode: sanitizePostalCode(e.target.value) })}
                      placeholder={placeholders.postalCode}
                      className="w-full px-4 py-3 rounded-xl input-nordic"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2" style={{ color: theme.textSoft }}>
                      {t('payment.phone')} *
                    </label>
                    <input
                      type="tel"
                      value={customerInfo.phone}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, phone: sanitizePhone(e.target.value) })}
                      placeholder={placeholders.phone}
                      className="w-full px-4 py-3 rounded-xl input-nordic"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Shipping - NEW IMPLEMENTATION */}
              <div className="mb-8 pt-8" style={{ borderTop: `1px solid ${theme.border}` }}>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: theme.bgWarm }}
                    >
                      <span className="font-serif font-semibold" style={{ color: theme.text }}>2</span>
                    </div>
                    <h3 className="font-serif text-xl" style={{ color: theme.text }}>
                      {t('payment.shippingSelection')}
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowShippingInfo(true)}
                    className="text-sm font-medium flex items-center gap-1 hover:opacity-70 transition-opacity"
                    style={{ color: theme.accent }}
                  >
                    <Icons.Info />
                    {t('payment.viewAllOptions')}
                  </button>
                </div>

                {/* New Shipping Selector Component */}
                <ShippingSelector
                  quantity={quantity}
                  selectedCountry={selectedCountry}
                  selectedDeliveryType={selectedDeliveryType}
                  onCountryChange={setSelectedCountry}
                  onDeliveryTypeChange={setSelectedDeliveryType}
                  onShippingCalculated={handleShippingCalculated}
                />

                {/* Shipping Summary */}
                {shippingCalc && (
                  <div
                    className="mt-4 p-4 rounded-xl"
                    style={{ backgroundColor: theme.bgWarm, border: `1px solid ${theme.border}` }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{shippingCalc.countryFlag}</span>
                        <div>
                          <p className="font-medium" style={{ color: theme.text }}>
                            {shippingCalc.countryName}
                          </p>
                          <p className="text-sm" style={{ color: theme.textSoft }}>
                            {shippingCalc.serviceName} • {shippingCalc.deliveryDays} {t('payment.businessDays')}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg" style={{ color: theme.text }}>
                          {formatPrice(shippingCalc.totalPrice)}
                        </p>
                        <p className="text-xs" style={{ color: theme.textMuted }}>
                          {formatPrice(shippingCalc.basePrice)} + {formatPrice(shippingCalc.weightCost)} ({weightKg.toFixed(1)}kg)
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Section 3: Payment */}
              <div className="pt-8" style={{ borderTop: `1px solid ${theme.border}` }}>
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: theme.bgWarm }}
                  >
                    <span className="font-serif font-semibold" style={{ color: theme.text }}>3</span>
                  </div>
                  <h3 className="font-serif text-xl" style={{ color: theme.text }}>
                    {t('payment.paymentSection')}
                  </h3>
                </div>

                {/* Klarna Info */}
                <div
                  className="p-4 rounded-xl mb-6"
                  style={{ backgroundColor: theme.beigeLight, border: `1px dashed ${theme.beige}` }}
                >
                  <div className="flex items-start gap-3" style={{ color: theme.text }}>
                    <Icons.CreditCard />
                    <div>
                      <p className="font-medium">{t('payment.klarnaInfo.title')}</p>
                      <p className="text-sm mt-1" style={{ color: theme.textSoft }}>
                        {t('payment.klarnaInfo.description')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Payment Button */}
                <TruckDeliveryButton
                  onOrder={handlePayment}
                  totalPrice={totalPrice}
                  disabled={isProcessingPayment || !isFormValid()}
                  buttonText={`Complete Order — €${totalPrice.toFixed(2)}`}
                />

                {/* Security Notice */}
                <div className="mt-6 text-center">
                  <div className="flex items-center justify-center gap-2 text-xs" style={{ color: theme.textMuted }}>
                    <Icons.Shield />
                    <span>{t('payment.securityNotice')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Klarna Checkout Modal */}
      <KlarnaCheckoutModal
        isOpen={showKlarnaModal}
        onClose={() => setShowKlarnaModal(false)}
        orderData={klarnaOrderData}
        onSuccess={handleKlarnaSuccess}
        onError={handleKlarnaError}
      />

      {/* Click outside to close theme picker */}
      {showThemePicker && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowThemePicker(false)}
        />
      )}

      <Footer />
    </div>
  );
};

export default TartaryBuckwheatTeaPayment;
