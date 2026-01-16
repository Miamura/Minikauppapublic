import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Loader, AlertCircle, CheckCircle } from 'lucide-react';
import { createKlarnaOrder, getKlarnaCheckout } from '../services/klarnaService';

/**
 * Klarna Checkout Modal Component (HTML Snippet Injection Method)
 *
 * Uses Klarna's official integration: HTML snippet + DOM injection
 * NOT iframe-based (that doesn't work with Klarna's scripts)
 *
 * @param {boolean} isOpen - Modal visibility
 * @param {function} onClose - Close handler
 * @param {Object} orderData - Order data to send to Klarna
 * @param {function} onSuccess - Success callback (receives order ID)
 * @param {function} onError - Error callback (receives error message)
 */
const KlarnaCheckoutModal = ({
  isOpen,
  onClose,
  orderData,
  onSuccess,
  onError
}) => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [klarnaOrderId, setKlarnaOrderId] = useState(null);
  const [htmlSnippet, setHtmlSnippet] = useState(null);

  // Track if onSuccess has been called to prevent duplicate calls
  const successCalledRef = useRef(false);
  const containerRef = useRef(null);

  // Create Klarna order when modal opens
  useEffect(() => {
    if (isOpen && orderData) {
      initializeKlarnaCheckout();
    }
  }, [isOpen, orderData]);

  const initializeKlarnaCheckout = async () => {
    setLoading(true);
    setError(null);

    try {
      console.log('[Klarna Modal] Creating order...');

      // Step 1: Create Klarna order via backend
      const response = await createKlarnaOrder(orderData);

      if (response.klarna_order_id) {
        const orderId = response.klarna_order_id;
        setKlarnaOrderId(orderId);

        console.log('[Klarna Modal] Order created:', orderId);
        console.log('[Klarna Modal] Fetching checkout HTML snippet...');

        // Step 2: Get Klarna checkout HTML snippet from backend
        const checkoutHtml = await getKlarnaCheckout(orderId);

        if (checkoutHtml) {
          console.log('[Klarna Modal] HTML snippet received, length:', checkoutHtml.length);
          setHtmlSnippet(checkoutHtml);
        } else {
          throw new Error('No HTML snippet received from backend');
        }

        // ❌ DON'T call onSuccess here! Order created, but payment NOT complete yet!
        // ✅ onSuccess will be called only when Klarna confirms payment (see useEffect below)
      } else {
        throw new Error('No order ID received from Klarna');
      }
    } catch (err) {
      console.error('[Klarna Modal] Initialization error:', err);
      const errorMessage = err.message || 'Failed to initialize Klarna checkout';
      setError(errorMessage);

      // Call error callback
      if (onError) {
        onError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  // Inject HTML snippet into DOM and execute scripts
  useEffect(() => {
    if (!htmlSnippet || !containerRef.current) return;

    console.log('[Klarna Modal] Injecting HTML snippet into DOM...');

    // Clear previous content
    containerRef.current.innerHTML = '';

    // Create a temporary container
    const tempContainer = document.createElement('div');
    tempContainer.innerHTML = htmlSnippet;

    // Extract and re-execute all script tags (CRITICAL for Klarna to work!)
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
        console.log('[Klarna Modal] Loading external script:', oldScript.src);
      } else {
        newScript.textContent = oldScript.textContent;
        console.log('[Klarna Modal] Executing inline script');
      }

      // Append to container to execute
      containerRef.current.appendChild(newScript);
    });

    console.log('[Klarna Modal] HTML snippet injected, scripts executed');
  }, [htmlSnippet]);

  // Listen for Klarna payment completion messages via postMessage
  useEffect(() => {
    const handleMessage = (event) => {
      // ✅ SECURITY: Only accept messages from trusted origins
      const backendUrl = import.meta.env.VITE_KLARNA_API_URL || 'http://localhost:3000';

      const allowedOrigins = [
        'https://js.klarna.com',
        'https://klarna.com',
        'https://checkout.klarna.com',
        'http://localhost:3000', // Backend in development
        backendUrl // Production backend from env
      ];

      const isTrustedOrigin = allowedOrigins.some(origin => {
        try {
          const originHost = new URL(origin).hostname;
          const eventHost = new URL(event.origin).hostname;
          return eventHost.includes(originHost) || originHost.includes(eventHost);
        } catch {
          return false;
        }
      });

      if (!isTrustedOrigin) {
        console.log('[Klarna Modal] Ignoring message from untrusted origin:', event.origin);
        return;
      }

      console.log('[Klarna Modal] Received message from trusted origin:', event.data);

      // Klarna sends events when payment is complete
      if (event.data) {
        // ✅ Check ONLY for actual payment completion events
        if (
          event.data.type === 'klarna_checkout_complete' ||
          event.data.event === 'complete' ||
          event.data.action === 'checkout_complete'
        ) {
          console.log('[Klarna Modal] ✅ Payment completion detected!');

          // Call onSuccess only once
          if (!successCalledRef.current && onSuccess && klarnaOrderId) {
            successCalledRef.current = true;
            console.log('[Klarna Modal] Calling onSuccess with order ID:', klarnaOrderId);
            onSuccess(klarnaOrderId);
          }
        }
      }
    };

    if (isOpen) {
      window.addEventListener('message', handleMessage);
      return () => window.removeEventListener('message', handleMessage);
    }
  }, [isOpen, klarnaOrderId, onSuccess]);

  const handleClose = () => {
    setKlarnaOrderId(null);
    setHtmlSnippet(null);
    setError(null);
    setLoading(true);
    successCalledRef.current = false; // Reset success flag
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full max-h-[95vh] overflow-hidden flex flex-col">

        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-3xl z-10">
          <div className="flex items-center gap-3">
            <img
              src="https://cdn.klarna.com/1.0/shared/image/generic/logo/en_us/basic/logo_black.png"
              alt="Klarna"
              className="h-8"
            />
            <div className="h-6 w-px bg-gray-300"></div>
            <h2 className="text-xl font-bold text-gray-900">Secure Checkout</h2>
          </div>

          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close checkout"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Loading State */}
          {loading && !error && (
            <div className="flex flex-col items-center justify-center h-96 gap-4">
              <Loader className="w-12 h-12 text-emerald-600 animate-spin" />
              <p className="text-gray-600 text-lg">{t('klarnaCheckoutModal.loading.title')}</p>
              <p className="text-gray-400 text-sm">{t('klarnaCheckoutModal.loading.subtitle')}</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="flex flex-col items-center justify-center h-96 gap-4 p-8">
              <div className="bg-red-50 rounded-full p-4">
                <AlertCircle className="w-12 h-12 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">{t('klarnaCheckoutModal.error.title')}</h3>
              <p className="text-gray-600 text-center max-w-md">{error}</p>

              <div className="flex gap-3 mt-4">
                <button
                  onClick={handleClose}
                  className="px-6 py-2 bg-gray-200 hover:bg-gray-300 rounded-xl font-medium transition-colors"
                >
                  {t('klarnaCheckoutModal.error.goBack')}
                </button>
                <button
                  onClick={initializeKlarnaCheckout}
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium transition-colors"
                >
                  {t('klarnaCheckoutModal.error.tryAgain')}
                </button>
              </div>
            </div>
          )}

          {/* Klarna Checkout Container - HTML Snippet Injection */}
          {!loading && !error && (
            <div
              ref={containerRef}
              id="klarna-checkout-container"
              className="klarna-checkout-wrapper p-6 min-h-[600px]"
            />
          )}
        </div>

        {/* Footer - Security Badge */}
        {!error && (
          <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 rounded-b-3xl">
            <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>{t('klarnaCheckoutModal.security')}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default KlarnaCheckoutModal;
