// ============================================
// SHIPPING CONFIGURATION
// Configure your shipping rates and zones here
// ============================================

// Each product package = 100g
export const PACKAGE_WEIGHT_GRAMS = 100;

// ============================================
// SHIPPING RATES BY COUNTRY
// ============================================
export const SHIPPING_RATES = {
  // ==========================================
  // FINLAND (Domestic)
  // ==========================================
  FI: { 
    name: 'Finland', 
    nameFi: 'Suomi',
    flag: '🇫🇮',
    zone: 'domestic',
    deliveryDays: '1-3',
    options: {
      pickup: {
        id: 'postipaketti',
        name: 'Postipaketti',
        nameFi: 'Postipaketti',
        description: 'Pickup point',
        descriptionFi: 'Noutopiste',
        basePrice: 5.16,
        perKg: 0.212,
        deliveryDays: '2-4'
      },
      home: {
        id: 'kotipaketti',
        name: 'Kotipaketti',
        nameFi: 'Kotipaketti',
        description: 'Home delivery',
        descriptionFi: 'Kotiinkuljetus',
        basePrice: 10.08,
        perKg: 0.212,
        deliveryDays: '2-4'
      },
      express: {
        id: 'express',
        name: 'Express-paketti',
        nameFi: 'Express-paketti',
        description: 'Next day delivery',
        descriptionFi: 'Seuraavana päivänä',
        basePrice: 7.70,
        perKg: 0.226,
        deliveryDays: '1'
      },
      small_2kg: {
        id: 'pikkupaketti_2kg',
        name: 'Pikkupaketti ovelle (max 2kg)',
        nameFi: 'Pikkupaketti ovelle (max 2kg)',
        description: 'Small package to door, max 2kg',
        descriptionFi: 'Pieni paketti ovelle, max 2kg',
        basePrice: 4.17,
        perKg: 0,
        minWeight: 0,
        maxWeight: 2,
        deliveryDays: '2-5'
      },
      small_4kg: {
        id: 'pikkupaketti_4kg',
        name: 'Pikkupaketti ovelle (max 4kg)',
        nameFi: 'Pikkupaketti ovelle (max 4kg)',
        description: 'Small package to door, max 4kg',
        descriptionFi: 'Pieni paketti ovelle, max 4kg',
        basePrice: 5.33,
        perKg: 0,
        minWeight: 2.01,
        maxWeight: 4,
        deliveryDays: '2-5'
      }
    }
  },
  
  // ==========================================
  // BALTIC COUNTRIES
  // ==========================================
  EE: { 
    name: 'Estonia', 
    nameFi: 'Viro',
    flag: '🇪🇪', 
    zone: 'baltic', 
    basePrice: 6.98, 
    perKg: 0.213,
    deliveryDays: '3-5',
    serviceName: 'Postipaketti Baltiaan'
  },
  LV: { 
    name: 'Latvia', 
    nameFi: 'Latvia',
    flag: '🇱🇻', 
    zone: 'baltic', 
    basePrice: 6.98, 
    perKg: 0.213,
    deliveryDays: '3-5',
    serviceName: 'Postipaketti Baltiaan'
  },
  LT: { 
    name: 'Lithuania', 
    nameFi: 'Liettua',
    flag: '🇱🇹', 
    zone: 'baltic', 
    basePrice: 6.98, 
    perKg: 0.213,
    deliveryDays: '3-5',
    serviceName: 'Postipaketti Baltiaan'
  },
  
  // ==========================================
  // NORDIC COUNTRIES (Special pricing with options)
  // ==========================================
  SE: { 
    name: 'Sweden', 
    nameFi: 'Ruotsi',
    flag: '🇸🇪',
    zone: 'nordic',
    deliveryDays: '2-5',
    options: {
      pickup: { 
        id: 'pickup_parcel',
        name: 'PickUp Parcel', 
        description: 'Pickup point',
        basePrice: 6.34, 
        perKg: 0.318,
        deliveryDays: '3-5'
      },
      home: { 
        id: 'home_parcel',
        name: 'Home Parcel', 
        description: 'Home delivery',
        basePrice: 14.40, 
        perKg: 0.318,
        deliveryDays: '3-5'
      },
      express: { 
        id: 'express_business',
        name: 'Express Business Day', 
        description: 'Express delivery',
        basePrice: 10.58, 
        perKg: 0.212,
        deliveryDays: '1-2'
      },
    }
  },
  DK: { 
    name: 'Denmark', 
    nameFi: 'Tanska',
    flag: '🇩🇰',
    zone: 'nordic',
    deliveryDays: '2-5',
    options: {
      pickup: { 
        id: 'pickup_parcel',
        name: 'PickUp Parcel', 
        description: 'Pickup point',
        basePrice: 7.40, 
        perKg: 0.318,
        deliveryDays: '3-5'
      },
      home: { 
        id: 'home_parcel',
        name: 'Home Parcel', 
        description: 'Home delivery',
        basePrice: 14.40, 
        perKg: 0.318,
        deliveryDays: '3-5'
      },
      express: { 
        id: 'express_business',
        name: 'Express Business Day', 
        description: 'Express delivery',
        basePrice: 12.59, 
        perKg: 0.212,
        deliveryDays: '1-2'
      },
    }
  },
  NO: { 
    name: 'Norway', 
    nameFi: 'Norja',
    flag: '🇳🇴',
    zone: 'nordic',
    deliveryDays: '3-7',
    customsNote: 'Customs fees may apply',
    options: {
      express: { 
        id: 'express_business',
        name: 'Express Business Day', 
        description: 'Express delivery',
        basePrice: 50.64, 
        perKg: 0.954,
        deliveryDays: '2-4'
      },
    }
  },
  
  // ==========================================
  // EU ZONE 1 - Central Europe (Lower €/kg)
  // ==========================================
  DE: { 
    name: 'Germany', 
    nameFi: 'Saksa',
    flag: '🇩🇪', 
    zone: 'eu_central', 
    basePrice: 14.70, 
    perKg: 0.212,
    deliveryDays: '3-7',
    serviceName: 'Express Business Day'
  },
  NL: { 
    name: 'Netherlands', 
    nameFi: 'Alankomaat',
    flag: '🇳🇱', 
    zone: 'eu_central', 
    basePrice: 14.70, 
    perKg: 0.212,
    deliveryDays: '3-7',
    serviceName: 'Express Business Day'
  },
  BE: { 
    name: 'Belgium', 
    nameFi: 'Belgia',
    flag: '🇧🇪', 
    zone: 'eu_central', 
    basePrice: 14.70, 
    perKg: 0.212,
    deliveryDays: '3-7',
    serviceName: 'Express Business Day'
  },
  LU: { 
    name: 'Luxembourg', 
    nameFi: 'Luxemburg',
    flag: '🇱🇺', 
    zone: 'eu_central', 
    basePrice: 19.80, 
    perKg: 0.212,
    deliveryDays: '3-7',
    serviceName: 'Express Business Day'
  },
  
  // ==========================================
  // EU ZONE 2 - Western & Eastern Europe
  // ==========================================
  AT: { 
    name: 'Austria', 
    nameFi: 'Itävalta',
    flag: '🇦🇹', 
    zone: 'eu_west', 
    basePrice: 14.70, 
    perKg: 0.954,
    deliveryDays: '3-7',
    serviceName: 'Express Business Day'
  },
  FR: { 
    name: 'France', 
    nameFi: 'Ranska',
    flag: '🇫🇷', 
    zone: 'eu_west', 
    basePrice: 14.70, 
    perKg: 0.954,
    deliveryDays: '3-7',
    serviceName: 'Express Business Day'
  },
  GB: { 
    name: 'United Kingdom', 
    nameFi: 'Iso-Britannia',
    flag: '🇬🇧', 
    zone: 'eu_west', 
    basePrice: 14.70, 
    perKg: 0.954,
    deliveryDays: '3-7',
    serviceName: 'Express Business Day',
    customsNote: 'Customs fees may apply'
  },
  IE: { 
    name: 'Ireland', 
    nameFi: 'Irlanti',
    flag: '🇮🇪', 
    zone: 'eu_west', 
    basePrice: 19.80, 
    perKg: 0.954,
    deliveryDays: '4-8',
    serviceName: 'Express Business Day'
  },
  PL: { 
    name: 'Poland', 
    nameFi: 'Puola',
    flag: '🇵🇱', 
    zone: 'eu_east', 
    basePrice: 19.80, 
    perKg: 0.954,
    deliveryDays: '3-7',
    serviceName: 'Express Business Day'
  },
  CZ: { 
    name: 'Czech Republic', 
    nameFi: 'Tšekki',
    flag: '🇨🇿', 
    zone: 'eu_east', 
    basePrice: 19.80, 
    perKg: 0.954,
    deliveryDays: '3-7',
    serviceName: 'Express Business Day'
  },
  SK: { 
    name: 'Slovakia', 
    nameFi: 'Slovakia',
    flag: '🇸🇰', 
    zone: 'eu_east', 
    basePrice: 19.80, 
    perKg: 0.954,
    deliveryDays: '3-7',
    serviceName: 'Express Business Day'
  },
  HU: { 
    name: 'Hungary', 
    nameFi: 'Unkari',
    flag: '🇭🇺', 
    zone: 'eu_east', 
    basePrice: 19.80, 
    perKg: 0.954,
    deliveryDays: '3-7',
    serviceName: 'Express Business Day'
  },
  SI: { 
    name: 'Slovenia', 
    nameFi: 'Slovenia',
    flag: '🇸🇮', 
    zone: 'eu_east', 
    basePrice: 19.80, 
    perKg: 0.954,
    deliveryDays: '3-7',
    serviceName: 'Express Business Day'
  },
  IT: { 
    name: 'Italy', 
    nameFi: 'Italia',
    flag: '🇮🇹', 
    zone: 'eu_south', 
    basePrice: 19.80, 
    perKg: 0.954,
    deliveryDays: '4-8',
    serviceName: 'Express Business Day'
  },
  RO: { 
    name: 'Romania', 
    nameFi: 'Romania',
    flag: '🇷🇴', 
    zone: 'eu_east', 
    basePrice: 19.80, 
    perKg: 0.954,
    deliveryDays: '4-8',
    serviceName: 'Express Business Day'
  },
  
  // ==========================================
  // EU ZONE 3 - Southern Europe (Higher rates)
  // ==========================================
  ES: { 
    name: 'Spain', 
    nameFi: 'Espanja',
    flag: '🇪🇸', 
    zone: 'eu_south', 
    basePrice: 24.99, 
    perKg: 0.954,
    deliveryDays: '4-8',
    serviceName: 'Express Business Day'
  },
  PT: { 
    name: 'Portugal', 
    nameFi: 'Portugali',
    flag: '🇵🇹', 
    zone: 'eu_south', 
    basePrice: 24.99, 
    perKg: 0.954,
    deliveryDays: '4-8',
    serviceName: 'Express Business Day'
  },
  BG: { 
    name: 'Bulgaria', 
    nameFi: 'Bulgaria',
    flag: '🇧🇬', 
    zone: 'eu_south', 
    basePrice: 24.99, 
    perKg: 0.954,
    deliveryDays: '4-8',
    serviceName: 'Express Business Day'
  },
  HR: { 
    name: 'Croatia', 
    nameFi: 'Kroatia',
    flag: '🇭🇷', 
    zone: 'eu_south', 
    basePrice: 24.99, 
    perKg: 0.954,
    deliveryDays: '4-8',
    serviceName: 'Express Business Day'
  },
  GR: { 
    name: 'Greece', 
    nameFi: 'Kreikka',
    flag: '🇬🇷', 
    zone: 'eu_south', 
    basePrice: 40.51, 
    perKg: 0.954,
    deliveryDays: '5-10',
    serviceName: 'Express Business Day'
  },
  
  // ==========================================
  // NON-EU EUROPE
  // ==========================================
  CH: { 
    name: 'Switzerland', 
    nameFi: 'Sveitsi',
    flag: '🇨🇭', 
    zone: 'non_eu', 
    basePrice: 50.80, 
    perKg: 0.954,
    deliveryDays: '4-8',
    serviceName: 'Express Business Day',
    customsNote: 'Customs fees may apply'
  },
  IS: { 
    name: 'Iceland', 
    nameFi: 'Islanti',
    flag: '🇮🇸', 
    zone: 'non_eu', 
    basePrice: 50.80, 
    perKg: 0.954,
    deliveryDays: '5-10',
    serviceName: 'Express Business Day',
    customsNote: 'Customs fees may apply'
  },
};

// ============================================
// COUNTRY GROUPS FOR UI DISPLAY
// ============================================
export const COUNTRY_GROUPS = [
  { 
    id: 'domestic', 
    label: 'Finland', 
    labelFi: 'Suomi',
    countries: ['FI'] 
  },
  { 
    id: 'nordic', 
    label: 'Nordic Countries', 
    labelFi: 'Pohjoismaat',
    countries: ['SE', 'DK', 'NO'] 
  },
  { 
    id: 'baltic', 
    label: 'Baltic Countries', 
    labelFi: 'Baltian maat',
    countries: ['EE', 'LV', 'LT'] 
  },
  { 
    id: 'eu_central', 
    label: 'Central Europe', 
    labelFi: 'Keski-Eurooppa',
    countries: ['DE', 'NL', 'BE', 'AT', 'LU'] 
  },
  { 
    id: 'eu_west', 
    label: 'Western Europe', 
    labelFi: 'Länsi-Eurooppa',
    countries: ['FR', 'GB', 'IE'] 
  },
  { 
    id: 'eu_east', 
    label: 'Eastern Europe', 
    labelFi: 'Itä-Eurooppa',
    countries: ['PL', 'CZ', 'SK', 'HU', 'SI', 'RO'] 
  },
  { 
    id: 'eu_south', 
    label: 'Southern Europe', 
    labelFi: 'Etelä-Eurooppa',
    countries: ['IT', 'ES', 'PT', 'BG', 'HR', 'GR'] 
  },
  { 
    id: 'non_eu', 
    label: 'Non-EU', 
    labelFi: 'EU:n ulkopuolella',
    countries: ['CH', 'IS'] 
  },
];

// ============================================
// EXTRA SERVICES
// ============================================
export const EXTRA_SERVICES = {
  fragile: {
    id: 'fragile',
    name: 'Fragile',
    nameFi: 'Särkyvä',
    description: 'Fragile handling',
    descriptionFi: 'Varovainen käsittely',
    price: 3.39
  },
  oversized: {
    id: 'oversized',
    name: 'Oversized',
    nameFi: 'Suuri paketti',
    description: 'Large package surcharge',
    descriptionFi: 'Suuren paketin lisämaksu',
    price: 3.39
  }
};

// ============================================
// CALCULATION FUNCTIONS
// ============================================

/**
 * Calculate weight in kg from quantity
 * @param {number} quantity - Number of packages
 * @returns {number} Weight in kg
 */
export const calculateWeight = (quantity) => {
  return (quantity * PACKAGE_WEIGHT_GRAMS) / 1000;
};

/**
 * Calculate shipping price for a country
 * @param {string} countryCode - ISO country code
 * @param {number} quantity - Number of packages
 * @param {string} deliveryType - 'pickup', 'home', 'express', or 'standard'
 * @returns {object|null} Shipping calculation result
 */
export const calculateShipping = (countryCode, quantity, deliveryType = 'pickup') => {
  const country = SHIPPING_RATES[countryCode];
  if (!country) return null;
  
  const weightKg = calculateWeight(quantity);
  
  // Countries with multiple delivery options
  if (country.options) {
    // Get the requested option, or fallback to first available
    const option = country.options[deliveryType] 
      || country.options.pickup 
      || country.options.express
      || Object.values(country.options)[0];
    
    if (!option) return null;
    
    // Check weight limits for small packages
    if (option.maxWeight && weightKg > option.maxWeight) {
      return null; // Weight exceeds limit for this option
    }
    
    const basePrice = option.basePrice;
    const weightCost = option.perKg * weightKg;
    const totalPrice = basePrice + weightCost;
    
    return {
      countryCode,
      countryName: country.name,
      countryFlag: country.flag,
      serviceName: option.name,
      serviceDescription: option.description,
      deliveryType,
      deliveryDays: option.deliveryDays || country.deliveryDays,
      basePrice,
      perKg: option.perKg,
      weightKg,
      weightCost,
      totalPrice: Math.round(totalPrice * 100) / 100,
      customsNote: country.customsNote || null,
    };
  }
  
  // Simple pricing (single option countries)
  const basePrice = country.basePrice;
  const weightCost = country.perKg * weightKg;
  const totalPrice = basePrice + weightCost;
  
  return {
    countryCode,
    countryName: country.name,
    countryFlag: country.flag,
    serviceName: country.serviceName || 'Express Business Day',
    serviceDescription: 'Standard delivery',
    deliveryType: 'standard',
    deliveryDays: country.deliveryDays,
    basePrice,
    perKg: country.perKg,
    weightKg,
    weightCost,
    totalPrice: Math.round(totalPrice * 100) / 100,
    customsNote: country.customsNote || null,
  };
};

/**
 * Get available delivery options for a country
 * @param {string} countryCode - ISO country code
 * @param {number} quantity - Number of packages (for weight limit checking)
 * @returns {array} Available delivery options
 */
export const getDeliveryOptions = (countryCode, quantity = 1) => {
  const country = SHIPPING_RATES[countryCode];
  if (!country) return [];
  
  const weightKg = calculateWeight(quantity);
  
  if (country.options) {
    return Object.entries(country.options)
      .filter(([key, option]) => {
        // Filter out options based on weight limits
        // Check minimum weight
        if (option.minWeight && weightKg < option.minWeight) {
          return false;
        }
        // Check maximum weight
        if (option.maxWeight && weightKg > option.maxWeight) {
          return false;
        }
        return true;
      })
      .map(([key, option]) => ({
        id: key,
        ...option,
        price: calculateShipping(countryCode, quantity, key)?.totalPrice || 0
      }));
  }
  
  // Single option country
  return [{
    id: 'standard',
    name: country.serviceName || 'Express Business Day',
    description: 'Standard delivery',
    basePrice: country.basePrice,
    perKg: country.perKg,
    deliveryDays: country.deliveryDays,
    price: calculateShipping(countryCode, quantity)?.totalPrice || 0
  }];
};

/**
 * Get cheapest shipping option for a country
 * @param {string} countryCode - ISO country code
 * @param {number} quantity - Number of packages
 * @returns {object|null} Cheapest shipping option
 */
export const getCheapestOption = (countryCode, quantity) => {
  const options = getDeliveryOptions(countryCode, quantity);
  if (options.length === 0) return null;
  
  return options.reduce((cheapest, option) => 
    option.price < cheapest.price ? option : cheapest
  , options[0]);
};

/**
 * Format price in EUR
 * @param {number} price - Price value
 * @returns {string} Formatted price
 */
export const formatPrice = (price) => {
  return new Intl.NumberFormat('fi-FI', { 
    style: 'currency', 
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2 
  }).format(price);
};

/**
 * Get all countries as flat array for dropdowns
 * @returns {array} All countries
 */
export const getAllCountries = () => {
  return Object.entries(SHIPPING_RATES).map(([code, data]) => ({
    code,
    ...data
  }));
};

/**
 * Find country code by country name
 * @param {string} name - Country name
 * @returns {string|null} Country code
 */
export const findCountryCode = (name) => {
  const entry = Object.entries(SHIPPING_RATES).find(([code, data]) => 
    data.name.toLowerCase() === name.toLowerCase() ||
    data.nameFi?.toLowerCase() === name.toLowerCase()
  );
  return entry ? entry[0] : null;
};

export default {
  SHIPPING_RATES,
  COUNTRY_GROUPS,
  EXTRA_SERVICES,
  PACKAGE_WEIGHT_GRAMS,
  calculateWeight,
  calculateShipping,
  getDeliveryOptions,
  getCheapestOption,
  formatPrice,
  getAllCountries,
  findCountryCode,
};