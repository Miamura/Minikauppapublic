/**
 * Input Sanitization Utilities
 * Prevents XSS attacks and malicious input
 */

/**
 * Remove null bytes and other control characters to prevent Unicode bypass attacks
 * @param {string} input - Raw input
 * @returns {string} String without control characters
 */
const removeControlCharacters = (input) => {
  // Remove null bytes, unicode control chars, and zero-width characters
  return input.replace(/[\x00-\x1F\x7F\u200B-\u200D\uFEFF]/g, '');
};

/**
 * Sanitize text input - removes HTML tags and dangerous characters
 * @param {string} input - Raw user input
 * @returns {string} Sanitized string
 */
export const sanitizeText = (input) => {
  if (typeof input !== 'string') return '';

  return input
    .replace(/[<>]/g, '') // Remove < and > to prevent HTML injection
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers like onclick=
    .replace(/[\x00-\x1F\x7F\u200B-\u200D\uFEFF]/g, '') // Remove control characters & unicode bypass attempts
    .trim()
    .slice(0, 200); // Limit length
};

/**
 * Sanitize name input - allows only letters, spaces, hyphens, apostrophes
 * Supports Turkish (Ğğ, İı, Şş, Çç, Öö, Üü) and Finnish (Ää, Åå, Öö) characters
 * @param {string} input - Raw name input
 * @returns {string} Sanitized name
 */
export const sanitizeName = (input) => {
  if (typeof input !== 'string') return '';

  return removeControlCharacters(input)
    .replace(/[<>]/g, '')
    .replace(/[^a-zA-ZÀ-ÿĞğİıŞşÇçÖöÜüÄäÅå\s\-']/g, '') // Allow letters (including Turkish & Finnish), spaces, hyphens, apostrophes
    .trim()
    .slice(0, 100);
};

/**
 * Sanitize email input with basic format validation
 * @param {string} input - Raw email input
 * @returns {string} Sanitized email
 */
export const sanitizeEmail = (input) => {
  if (typeof input !== 'string') return '';

  const sanitized = input
    .toLowerCase()
    .replace(/[<>]/g, '')
    .replace(/\s/g, '') // Remove spaces
    .replace(/[\x00-\x1F\x7F\u200B-\u200D\uFEFF]/g, '') // Remove control characters
    .trim()
    .slice(0, 100);

  return sanitized;
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid email format
 */
export const isValidEmail = (email) => {
  if (!email || typeof email !== 'string') return false;

  // Basic email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Sanitize phone number - allows only numbers, spaces, +, -, (, )
 * @param {string} input - Raw phone input
 * @returns {string} Sanitized phone
 */
export const sanitizePhone = (input) => {
  if (typeof input !== 'string') return '';

  return input
    .replace(/[<>]/g, '')
    .replace(/[^\d\s\+\-\(\)]/g, '')
    .trim()
    .slice(0, 20);
};

/**
 * Sanitize address input
 * @param {string} input - Raw address input
 * @returns {string} Sanitized address
 */
export const sanitizeAddress = (input) => {
  if (typeof input !== 'string') return '';

  return input
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+=/gi, '')
    .replace(/[\x00-\x1F\x7F\u200B-\u200D\uFEFF]/g, '') // Remove control characters & unicode bypass attempts
    .trim()
    .slice(0, 200);
};

/**
 * Sanitize postal code - allows only alphanumeric and hyphens
 * @param {string} input - Raw postal code input
 * @returns {string} Sanitized postal code
 */
export const sanitizePostalCode = (input) => {
  if (typeof input !== 'string') return '';

  return input
    .toUpperCase()
    .replace(/[^A-Z0-9\-\s]/g, '')
    .trim()
    .slice(0, 10);
};

/**
 * Sanitize city name
 * Supports Turkish (Ğğ, İı, Şş, Çç, Öö, Üü) and Finnish (Ää, Åå, Öö) characters
 * @param {string} input - Raw city input
 * @returns {string} Sanitized city
 */
export const sanitizeCity = (input) => {
  if (typeof input !== 'string') return '';

  return removeControlCharacters(input)
    .replace(/[<>]/g, '')
    .replace(/[^a-zA-ZÀ-ÿĞğİıŞşÇçÖöÜüÄäÅå\s\-']/g, '') // Allow letters (including Turkish & Finnish), spaces, hyphens, apostrophes
    .trim()
    .slice(0, 100);
};

/**
 * Validate and sanitize all customer info
 * @param {Object} customerInfo - Customer information object
 * @returns {Object} Sanitized customer info
 */
export const sanitizeCustomerInfo = (customerInfo) => {
  return {
    name: sanitizeName(customerInfo.name || ''),
    email: sanitizeEmail(customerInfo.email || ''),
    phone: sanitizePhone(customerInfo.phone || ''),
    address: sanitizeAddress(customerInfo.address || ''),
    city: sanitizeCity(customerInfo.city || ''),
    postalCode: sanitizePostalCode(customerInfo.postalCode || ''),
    country: sanitizeText(customerInfo.country || '')
  };
};

/**
 * HTML escape for rendering user content (defense in depth)
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
export const escapeHtml = (text) => {
  if (typeof text !== 'string') return '';

  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
    '/': '&#x2F;'
  };

  return text.replace(/[&<>"'/]/g, (char) => map[char]);
};
