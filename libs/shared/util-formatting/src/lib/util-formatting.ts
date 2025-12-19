// ============================================
// CURRENCY FORMATTING (African Markets)
// ============================================

type SupportedCurrency = 'NGN' | 'GHS' | 'KES' | 'USD';

const currencyConfig: Record<
  SupportedCurrency,
  { locale: string; currency: string }
> = {
  NGN: { locale: 'en-NG', currency: 'NGN' },
  GHS: { locale: 'en-GH', currency: 'GHS' },
  KES: { locale: 'en-KE', currency: 'KES' },
  USD: { locale: 'en-US', currency: 'USD' },
};

/**
 * Format amount from minor units (kobo/cents) to display currency
 * @param amount Amount in minor units (kobo, pesewas, cents)
 * @param currency Currency code (NGN, GHS, KES, USD)
 */
export function formatCurrency(
  amount: number,
  currency: SupportedCurrency = 'NGN',
): string {
  const config = currencyConfig[currency] || currencyConfig.NGN;
  const majorUnits = amount / 100;

  return new Intl.NumberFormat(config.locale, {
    style: 'currency',
    currency: config.currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(majorUnits);
}

/**
 * Convert major units to minor units (e.g., Naira to kobo)
 */
export function toMinorUnits(amount: number): number {
  return Math.round(amount * 100);
}

/**
 * Convert minor units to major units (e.g., kobo to Naira)
 */
export function toMajorUnits(amount: number): number {
  return amount / 100;
}

/**
 * Format price for display with optional compare price
 */
export function formatPriceDisplay(
  price: number,
  comparePrice?: number,
  currency: SupportedCurrency = 'NGN',
): { current: string; original?: string; discount?: number } {
  const current = formatCurrency(price, currency);

  if (comparePrice && comparePrice > price) {
    const original = formatCurrency(comparePrice, currency);
    const discount = Math.round(((comparePrice - price) / comparePrice) * 100);
    return { current, original, discount };
  }

  return { current };
}

// ============================================
// DATE FORMATTING
// ============================================

/**
 * Format date for display
 */
export function formatDate(
  date: Date | string,
  options?: Intl.DateTimeFormatOptions,
): string {
  const d = typeof date === 'string' ? new Date(date) : date;

  return new Intl.DateTimeFormat('en-NG', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  }).format(d);
}

/**
 * Format date with time
 */
export function formatDateTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;

  return new Intl.DateTimeFormat('en-NG', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
}

/**
 * Format relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - d.getTime()) / 1000);

  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

  if (diffInSeconds < 60) return rtf.format(-diffInSeconds, 'second');
  if (diffInSeconds < 3600)
    return rtf.format(-Math.floor(diffInSeconds / 60), 'minute');
  if (diffInSeconds < 86400)
    return rtf.format(-Math.floor(diffInSeconds / 3600), 'hour');
  if (diffInSeconds < 2592000)
    return rtf.format(-Math.floor(diffInSeconds / 86400), 'day');
  if (diffInSeconds < 31536000)
    return rtf.format(-Math.floor(diffInSeconds / 2592000), 'month');
  return rtf.format(-Math.floor(diffInSeconds / 31536000), 'year');
}

// ============================================
// PHONE NUMBER FORMATTING (African Markets)
// ============================================

const countryPhoneCodes: Record<string, string> = {
  NG: '+234',
  GH: '+233',
  KE: '+254',
};

/**
 * Format phone number for display
 */
export function formatPhoneNumber(phone: string, countryCode = 'NG'): string {
  const cleaned = phone.replace(/\D/g, '');
  const prefix = countryPhoneCodes[countryCode] || '+234';

  // If already has country code
  if (cleaned.startsWith(prefix.replace('+', ''))) {
    return `+${cleaned}`;
  }

  // Remove leading zero and add country code
  const withoutLeadingZero = cleaned.startsWith('0')
    ? cleaned.slice(1)
    : cleaned;
  return `${prefix}${withoutLeadingZero}`;
}

// ============================================
// ADDRESS FORMATTING
// ============================================

interface AddressComponents {
  streetAddress: string;
  landmark?: string;
  city: string;
  state: string;
  postalCode?: string;
  countryCode: string;
}

/**
 * Format address for display
 */
export function formatAddress(address: AddressComponents): string {
  const parts = [address.streetAddress];

  if (address.landmark) {
    parts.push(address.landmark);
  }

  parts.push(`${address.city}, ${address.state}`);

  if (address.postalCode) {
    parts.push(address.postalCode);
  }

  const countryNames: Record<string, string> = {
    NG: 'Nigeria',
    GH: 'Ghana',
    KE: 'Kenya',
  };

  parts.push(countryNames[address.countryCode] || address.countryCode);

  return parts.join(', ');
}

// ============================================
// STRING UTILITIES
// ============================================

/**
 * Generate URL-friendly slug from string
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 3)}...`;
}

/**
 * Capitalize first letter
 */
export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

// ============================================
// NUMBER FORMATTING
// ============================================

/**
 * Format number with commas
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-NG').format(num);
}

/**
 * Format percentage
 */
export function formatPercentage(value: number, decimals = 0): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Format stock status
 */
export function formatStockStatus(stock: number): {
  text: string;
  variant: 'success' | 'warning' | 'error';
} {
  if (stock === 0) return { text: 'Out of Stock', variant: 'error' };
  if (stock < 10) return { text: `Only ${stock} left`, variant: 'warning' };
  return { text: 'In Stock', variant: 'success' };
}
