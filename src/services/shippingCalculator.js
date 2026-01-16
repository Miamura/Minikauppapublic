/**
 * Shipping Calculator Service
 * Calculates shipping costs, package sizes, and zones
 *
 * TODO: Move to backend API before production launch
 * Backend endpoint: POST /api/calculate-shipping
 */

// Package dimensions per unit
const PACKAGE_WEIGHT_PER_UNIT = 100; // grams
const PACKAGE_DIMS_PER_UNIT = { length: 20, width: 12, height: 1 }; // cm

// Posti pricing structure [standard, express]
export const POSTI_PRICING = {
  S: {
    FI: [8.90, 12.90],
    BALTICS: [11.90, 16.90],
    Z1_EU_NW: [19.90, 27.90],
    Z1_NO: [22.90, 32.90],
    Z2_EU_EXT: [22.90, 32.90],
    Z2_NON_EU_W: [22.90, 32.90]
  },
  M: {
    FI: [10.90, 14.90],
    BALTICS: [13.90, 18.90],
    Z1_EU_NW: [20.90, 29.90],
    Z1_NO: [23.90, 33.90],
    Z2_EU_EXT: [23.90, 33.90],
    Z2_NON_EU_W: [23.90, 33.90]
  },
  L: {
    FI: [14.50, 18.50],
    BALTICS: [16.90, 21.90],
    Z1_EU_NW: [28.90, 38.90],
    Z1_NO: [35.90, 45.90],
    Z2_EU_EXT: [35.90, 45.90],
    Z2_NON_EU_W: [35.90, 45.90]
  },
  XL: {
    FI: [22.90, 32.90],
    BALTICS: [19.90, 29.90],
    Z1_EU_NW: [34.90, 49.90],
    Z1_NO: [45.90, 60.90],
    Z2_EU_EXT: [45.90, 60.90],
    Z2_NON_EU_W: [45.90, 60.90]
  },
  XXL: {
    FI: [44.90, 64.90],
    BALTICS: [21.90, 31.90],
    Z1_EU_NW: [39.90, 59.90],
    Z1_NO: [49.90, 69.90],
    Z2_EU_EXT: [49.90, 69.90],
    Z2_NON_EU_W: [49.90, 69.90]
  }
};

// Zone to countries mapping
export const COUNTRY_TO_ZONE = {
  finland: 'FI',
  estonia: 'BALTICS',
  latvia: 'BALTICS',
  lithuania: 'BALTICS',
  germany: 'Z1_EU_NW',
  austria: 'Z1_EU_NW',
  belgium: 'Z1_EU_NW',
  denmark: 'Z1_EU_NW',
  france: 'Z1_EU_NW',
  netherlands: 'Z1_EU_NW',
  sweden: 'Z1_EU_NW',
  norway: 'Z1_NO',
  ireland: 'Z2_EU_EXT',
  luxembourg: 'Z2_EU_EXT',
  italy: 'Z2_EU_EXT',
  spain: 'Z2_EU_EXT',
  portugal: 'Z2_EU_EXT',
  poland: 'Z2_EU_EXT',
  czechRepublic: 'Z2_EU_EXT',
  slovakia: 'Z2_EU_EXT',
  hungary: 'Z2_EU_EXT',
  slovenia: 'Z2_EU_EXT',
  croatia: 'Z2_EU_EXT',
  romania: 'Z2_EU_EXT',
  bulgaria: 'Z2_EU_EXT',
  greece: 'Z2_EU_EXT',
  cyprus: 'Z2_EU_EXT',
  malta: 'Z2_EU_EXT',
  unitedKingdom: 'Z2_NON_EU_W',
  switzerland: 'Z2_NON_EU_W',
  iceland: 'Z2_NON_EU_W',
  liechtenstein: 'Z2_NON_EU_W'
};

/**
 * Calculate package size based on quantity
 * @param {number} quantity - Number of items
 * @returns {string} Package size (S/M/L/XL/XXL)
 */
export const calculatePackageSize = (quantity) => {
  const totalWeight = (quantity * PACKAGE_WEIGHT_PER_UNIT) / 1000; // kg
  const totalHeight = quantity * PACKAGE_DIMS_PER_UNIT.height; // cm

  // Posti size limits
  if (totalWeight <= 2 && totalHeight <= 3 && quantity <= 3) return 'S';
  if (totalWeight <= 2 && totalHeight <= 5 && quantity <= 5) return 'M';
  if (totalWeight <= 5 && totalHeight <= 7 && quantity <= 7) return 'L';
  if (totalWeight <= 10 && totalHeight <= 10 && quantity <= 10) return 'XL';
  return 'XXL';
};

/**
 * Get zone code by country key
 * @param {string} countryKey - Country identifier (e.g., "finland", "germany")
 * @returns {string|null} Zone code or null if not found
 */
export const getZoneByCountry = (countryKey) => {
  return COUNTRY_TO_ZONE[countryKey] || null;
};

/**
 * Calculate shipping cost
 * @param {number} quantity - Number of items
 * @param {string} countryKey - Country identifier
 * @param {string} shippingType - "standard" or "express"
 * @returns {Object} Shipping calculation result
 */
export const calculateShipping = (quantity, countryKey, shippingType) => {
  const packageSize = calculatePackageSize(quantity);
  const zoneCode = getZoneByCountry(countryKey);

  if (!zoneCode) {
    return {
      error: 'Invalid country',
      packageSize: null,
      shippingCost: 0,
      zone: null
    };
  }

  const pricing = POSTI_PRICING[packageSize][zoneCode];
  const shippingCost = pricing[shippingType === 'express' ? 1 : 0];

  return {
    packageSize,
    shippingCost,
    zone: zoneCode,
    error: null
  };
};

/**
 * Validate order before checkout
 * @param {Object} orderData - Order information
 * @returns {Object} Validation result
 */
export const validateOrder = (orderData) => {
  const { quantity, countryKey, shippingType, customerInfo } = orderData;

  const errors = [];

  // Validate quantity
  if (!quantity || quantity < 1 || quantity > 99) {
    errors.push('Invalid quantity');
  }

  // Validate country
  if (!countryKey || !COUNTRY_TO_ZONE[countryKey]) {
    errors.push('Invalid shipping country');
  }

  // Validate shipping type
  if (!shippingType || !['standard', 'express'].includes(shippingType)) {
    errors.push('Invalid shipping type');
  }

  // Validate customer info
  const requiredFields = ['name', 'email', 'address', 'city', 'postalCode', 'phone'];
  requiredFields.forEach(field => {
    if (!customerInfo[field]) {
      errors.push(`Missing ${field}`);
    }
  });

  return {
    valid: errors.length === 0,
    errors
  };
};
