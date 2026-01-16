import { useEffect, useState, useRef } from 'react';
import { useSearchParams, useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getKlarnaConfirmation } from '../services/klarnaService';
import { Loader, AlertCircle, CheckCircle } from 'lucide-react';

// ============================================
// COLOR THEMES - Same as TartaryBuckwheatTeaPayment
// ============================================
const colorThemes = {
  nordic: {
    name: "Nordic",
    bg: "#FAF8F5",
    bgWarm: "#F5F1EB",
    bgCard: "#FFFFFF",
    primary: "#3D4A3A",
    primaryHover: "#4A5A47",
    accent: "#6B7B5E",
    sage: "#8A9A7D",
    beige: "#E8DFD0",
    beigeLight: "#FDF9F3",
    text: "#3D4A3A",
    textSoft: "#5A5A5A",
    textMuted: "#8A8A8A",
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

const KlarnaConfirmationPage = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const params = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [confirmationHtml, setConfirmationHtml] = useState(null);

  // Theme state
  const [currentTheme, setCurrentTheme] = useState("nordic");
  const [showThemePicker, setShowThemePicker] = useState(false);
  const theme = colorThemes[currentTheme];

  // Klarna snippet container
  const containerRef = useRef(null);

  useEffect(() => {
    // Get order ID from query param or path param
    const idFromQuery = searchParams.get('klarna_order_id');
    const idFromPath = params.klarna_order_id || params.orderId || (params && Object.values(params)[0]);
    const klarnaOrderId = idFromQuery || idFromPath;

    if (!klarnaOrderId) {
      setError('No order ID provided');
      setLoading(false);
      return;
    }

    loadConfirmation(klarnaOrderId);
  }, [searchParams, params]);

  const loadConfirmation = async (orderId) => {
    try {
      setLoading(true);
      setError(null);

      const html = await getKlarnaConfirmation(orderId);
      setConfirmationHtml(html);
    } catch (err) {
      console.error('Failed to load confirmation:', err);
      setError(err.message || 'Failed to load order confirmation');
    } finally {
      setLoading(false);
    }
  };

  // Re-execute scripts when HTML is loaded
  useEffect(() => {
    if (!confirmationHtml || !containerRef.current) return;

    console.log('[Klarna Confirmation] Injecting HTML snippet...');

    // Clear previous content
    containerRef.current.innerHTML = '';

    // Create temporary container
    const tempContainer = document.createElement('div');
    tempContainer.innerHTML = confirmationHtml;

    // Extract and re-execute all script tags
    const scriptTags = tempContainer.getElementsByTagName('script');
    const scripts = Array.from(scriptTags);

    // Append non-script content first
    while (tempContainer.firstChild) {
      if (tempContainer.firstChild.tagName === 'SCRIPT') {
        tempContainer.removeChild(tempContainer.firstChild);
      } else {
        containerRef.current.appendChild(tempContainer.firstChild);
      }
    }

    // Execute scripts one by one
    scripts.forEach((oldScript) => {
      const newScript = document.createElement('script');

      // Copy all attributes
      Array.from(oldScript.attributes).forEach((attr) => {
        newScript.setAttribute(attr.name, attr.value);
      });

      // Copy script content or src
      if (oldScript.src) {
        newScript.src = oldScript.src;
        console.log('[Klarna Confirmation] Loading external script:', oldScript.src);
      } else {
        newScript.textContent = oldScript.textContent;
        console.log('[Klarna Confirmation] Executing inline script');
      }

      // Append to container to execute
      containerRef.current.appendChild(newScript);
    });

    console.log('[Klarna Confirmation] HTML snippet injected, scripts executed');
  }, [confirmationHtml]);

  // Theme color preview circles
  const themeColors = {
    nordic: "#3D4A3A",
    terracotta: "#B85C38",
    ocean: "#2C5F6E",
    midnight: "#E8C872",
    rose: "#8B4A5E",
  };

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center transition-colors duration-500"
        style={{ backgroundColor: theme.bg }}
      >
        <div className="text-center">
          <Loader className="w-12 h-12 animate-spin mx-auto mb-4" style={{ color: theme.primary }} />
          <p className="text-lg" style={{ color: theme.textSoft }}>{t('klarnaConfirmation.loading')}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-4 transition-colors duration-500"
        style={{ backgroundColor: theme.bg }}
      >
        <div className="rounded-3xl shadow-2xl p-8 max-w-md w-full text-center" style={{ backgroundColor: theme.bgCard }}>
          <div className="rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: theme.bgWarm }}>
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h1 className="text-2xl font-bold mb-2" style={{ color: theme.text }}>{t('klarnaConfirmation.error.title')}</h1>
          <p className="mb-6" style={{ color: theme.textSoft }}>{error}</p>
          <button
            onClick={() => navigate('/')}
            className="btn-primary px-6 py-3 rounded-full font-medium transition-all"
            style={{ backgroundColor: theme.primary, color: currentTheme === 'midnight' ? '#1A1A2E' : 'white' }}
          >
            {t('klarnaConfirmation.error.returnHome')}
          </button>
        </div>
      </div>
    );
  }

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

        .btn-primary:hover {
          background: ${theme.primaryHover};
          transform: translateY(-2px);
          box-shadow: 0 8px 32px ${theme.primary}25;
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
      `}</style>

      {/* Custom Navbar */}
      <nav
        className="sticky top-0 z-50 backdrop-blur-xl border-b transition-colors duration-500"
        style={{
          backgroundColor: `${theme.bg}F0`,
          borderColor: theme.border
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Left Side - Back & Home */}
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
                <span className="text-sm font-medium">{t('klarnaConfirmation.navbar.back')}</span>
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
                <span className="text-sm font-medium">{t('klarnaConfirmation.navbar.home')}</span>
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
                  <span className="text-sm font-medium hidden sm:inline">{t('klarnaConfirmation.navbar.theme')}</span>
                  <div
                    className="w-4 h-4 rounded-full ml-1"
                    style={{ backgroundColor: theme.primary }}
                  />
                </button>

                {/* Theme Dropdown */}
                {showThemePicker && (
                  <div
                    className="absolute top-full mt-2 left-1/2 -translate-x-1/2 p-4 rounded-2xl shadow-2xl z-50"
                    style={{
                      backgroundColor: theme.bgCard,
                      border: `1px solid ${theme.border}`
                    }}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider mb-3 text-center" style={{ color: theme.textMuted }}>
                      {t('klarnaConfirmation.navbar.selectTheme')}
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
                    <div className="flex justify-center gap-3 mt-3">
                      {Object.entries(colorThemes).map(([key, t]) => (
                        <span
                          key={key}
                          className="text-[10px] w-10 text-center"
                          style={{ color: currentTheme === key ? theme.primary : theme.textMuted }}
                        >
                          {t.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side - Language */}
            <div className="flex items-center gap-2">
              <button
                className="flex items-center gap-2 px-4 py-2 rounded-full transition-all hover:shadow-md"
                style={{
                  backgroundColor: theme.bgCard,
                  color: theme.text,
                  border: `1px solid ${theme.border}`
                }}
              >
                <Icons.Language />
                <span className="text-sm font-medium">{t('klarnaConfirmation.navbar.language')}</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Success Banner */}
      <div
        className="py-4 transition-colors duration-500"
        style={{ backgroundColor: theme.primary }}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-2">
          <CheckCircle className="w-6 h-6" style={{ color: currentTheme === 'midnight' ? '#1A1A2E' : 'white' }} />
          <h1 className="text-xl font-semibold font-serif" style={{ color: currentTheme === 'midnight' ? '#1A1A2E' : 'white' }}>
            {t('klarnaConfirmation.success.title')}
          </h1>
        </div>
      </div>

      {/* Confirmation Content */}
      <div className="max-w-5xl mx-auto px-4 py-8 md:py-12">
        <div
          className="rounded-3xl shadow-2xl overflow-hidden transition-colors duration-500"
          style={{
            backgroundColor: theme.bgCard,
            border: `1px solid ${theme.border}`
          }}
        >
          <div
            ref={containerRef}
            className="klarna-confirmation-content p-6 md:p-8"
          />
        </div>

        {/* Action Button */}
        <div className="mt-8 text-center">
          <button
            onClick={() => navigate('/')}
            className="btn-primary px-8 py-4 rounded-full font-semibold text-lg inline-flex items-center gap-2"
          >
            <Icons.Home />
            <span>{t('klarnaConfirmation.success.continueShopping')}</span>
          </button>
        </div>
      </div>

      {/* Click outside to close theme picker */}
      {showThemePicker && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowThemePicker(false)}
        />
      )}
    </div>
  );
};

export default KlarnaConfirmationPage;
