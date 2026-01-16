/**
 * Klarna Payment Service
 * Handles Klarna Checkout integration via Minikauppa backend
 */

const API_BASE_URL = import.meta.env.VITE_KLARNA_API_URL || 'https://your-backend-api.com';
const API_KEY = import.meta.env.VITE_MINIKAUPPA_API_KEY || 'YOUR_API_KEY_HERE';

/**
 * Create Klarna order
 * @param {Object} orderData - Order information
 * @returns {Promise<Object>} Klarna order response
 */
export const createKlarnaOrder = async (orderData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/minikauppa/create-order`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': API_KEY
      },
      body: JSON.stringify(orderData)
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Backend error response:', errorData);
      console.error('Status:', response.status);
      throw new Error(errorData.error || errorData.message || 'Failed to create Klarna order');
    }

    return await response.json();
  } catch (error) {
    console.error('Klarna order creation error:', error);
    console.error('Request payload was:', orderData);
    throw error;
  }
};

/**
 * Format order data for Klarna API
 * @param {Object} params - Order parameters
 * @returns {Object} Formatted order data
 */
export const formatKlarnaOrderData = ({
  product,
  quantity,
  shippingCost,
  shippingMethod,
  customerInfo,
  country
}) => {
  // Convert prices to cents (integer)
  const productPriceCents = Math.round(product.price * 100);
  const productTotalCents = Math.round(product.price * quantity * 100);
  const shippingCostCents = Math.round(shippingCost * 100);

  return {
    cartItems: [
      {
        id: product.id || 'BUCKWHEAT_TEA_001',
        name: product.name || 'Organic Buckwheat Tea',
        price: productPriceCents,      // Integer cents format (e.g., 1190 for 11.90€)
        sale: productTotalCents        // Total price in cents
      }
    ],
    deliveryFee: shippingCostCents,    // Shipping fee in cents
    deliveryOption: shippingMethod === 'express' ? 'express' : 'home',  // 'home' for standard
    str_adrs: `${customerInfo.address}, ${customerInfo.postalCode} ${customerInfo.city}, ${country}`,
    address: {
      street: customerInfo.address,
      city: customerInfo.city,
      postal_code: customerInfo.postalCode
    }
  };
};

/**
 * Get Klarna checkout URL (for iframe)
 * @param {string} klarnaOrderId - Klarna order ID
 * @returns {string} Checkout URL with API key
 */
export const getKlarnaCheckoutUrl = (klarnaOrderId) => {
  return `${API_BASE_URL}/minikauppa/checkout/${klarnaOrderId}?api_key=${API_KEY}`;
};

/**
 * Get Klarna checkout HTML (with fetch and header)
 * @param {string} klarnaOrderId - Klarna order ID
 * @returns {Promise<string>} Checkout HTML
 */
export const getKlarnaCheckout = async (klarnaOrderId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/minikauppa/checkout/${klarnaOrderId}`, {
      method: 'GET',
      headers: {
        'X-API-Key': API_KEY,
        'Accept': 'text/html'
      }
    });

    if (!response.ok) {
      throw new Error(`Failed to get checkout: ${response.status}`);
    }

    return await response.text();
  } catch (error) {
    console.error('Klarna checkout error:', error);
    throw error;
  }
};

/**
 * Get Klarna confirmation URL (for iframe)
 * @param {string} klarnaOrderId - Klarna order ID
 * @returns {string} Confirmation URL with API key
 */
export const getKlarnaConfirmationUrl = (klarnaOrderId) => {
  return `${API_BASE_URL}/minikauppa/confirmation/${klarnaOrderId}?api_key=${API_KEY}`;
};

/**
 * Get Klarna confirmation HTML (with fetch and header)
 * @param {string} klarnaOrderId - Klarna order ID
 * @returns {Promise<string>} Confirmation HTML
 */
export const getKlarnaConfirmation = async (klarnaOrderId) => {
  try {
    console.log('[Klarna] Fetching confirmation for order:', klarnaOrderId);
    console.log('[Klarna] API URL:', `${API_BASE_URL}/minikauppa/confirmation/${klarnaOrderId}`);
    const response = await fetch(`${API_BASE_URL}/minikauppa/confirmation/${klarnaOrderId}`, {
      method: 'GET',
      headers: {
        'X-API-Key': API_KEY,
        'Accept': 'text/html'
      }
    });
console.log('[Klarna] Response status:', response.status);
    console.log('[Klarna] Response headers:', [...response.headers.entries()]);
    if (!response.ok) {
// Try to get error details
      const contentType = response.headers.get('content-type');
      let errorMessage = `Failed to get confirmation: ${response.status}`;

      if (contentType && contentType.includes('application/json')) {
        const errorData = await response.json();
        console.error('[Klarna] Error response (JSON):', errorData);
        errorMessage = errorData.error || errorData.message || errorMessage;
      } else {
        const errorText = await response.text();
        console.error('[Klarna] Error response (text):', errorText);
        if (errorText) errorMessage = errorText;
      }

      throw new Error(errorMessage);
    }

    const html = await response.text();
    console.log('[Klarna] Received HTML length:', html.length);
    console.log('[Klarna] HTML preview:', html.substring(0, 200));

    return html;

  } catch (error) {
    console.error('[Klarna] Confirmation error:', error);
    throw error;
  }
};
