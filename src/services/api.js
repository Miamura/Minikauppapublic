/**
 * API Service
 * Central API communication layer
 *
 * DEVELOPMENT MODE: Uses local calculation
 * PRODUCTION MODE: Switch to backend API
 */

import { calculateShipping as localCalculateShipping, validateOrder } from './shippingCalculator';

// Environment configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const USE_BACKEND_API = import.meta.env.VITE_USE_BACKEND === 'true';

/**
 * Calculate shipping cost
 * In development: Uses local calculation
 * In production: Calls backend API
 */
export const calculateShipping = async (quantity, countryKey, shippingType) => {
  if (USE_BACKEND_API) {
    // TODO: Uncomment when backend is ready
    /*
    try {
      const response = await fetch(`${API_BASE_URL}/calculate-shipping`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity, countryKey, shippingType })
      });

      if (!response.ok) {
        throw new Error('Failed to calculate shipping');
      }

      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
    */
    console.warn('Backend API not implemented yet, using local calculation');
  }

  // Development mode: Use local calculation
  return localCalculateShipping(quantity, countryKey, shippingType);
};

/**
 * Submit order
 * @param {Object} orderData - Complete order information
 * @returns {Promise<Object>} Order confirmation
 */
export const submitOrder = async (orderData) => {
  // Validate order locally first
  const validation = validateOrder(orderData);
  if (!validation.valid) {
    throw new Error(`Order validation failed: ${validation.errors.join(', ')}`);
  }

  if (USE_BACKEND_API) {
    // TODO: Uncomment when backend is ready
    /*
    try {
      const response = await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      if (!response.ok) {
        throw new Error('Failed to submit order');
      }

      return await response.json();
    } catch (error) {
      console.error('Order submission error:', error);
      throw error;
    }
    */
    console.warn('Backend API not implemented yet');
  }

  // Development mode: Simulate order submission
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        orderId: `DEV-${Date.now()}`,
        message: 'Order received (development mode)',
        ...orderData
      });
    }, 1500);
  });
};

/**
 * Get order status
 * @param {string} orderId - Order ID
 * @returns {Promise<Object>} Order status
 */
export const getOrderStatus = async (orderId) => {
  if (USE_BACKEND_API) {
    // TODO: Uncomment when backend is ready
    /*
    const response = await fetch(`${API_BASE_URL}/orders/${orderId}`);
    if (!response.ok) throw new Error('Failed to fetch order');
    return await response.json();
    */
  }

  // Development mode
  return {
    orderId,
    status: 'pending',
    message: 'Development mode - order tracking not available'
  };
};

export default {
  calculateShipping,
  submitOrder,
  getOrderStatus
};
