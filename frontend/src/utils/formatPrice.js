/**
 * Price & media utility helpers for Mr.Designer frontend.
 */

export const CURRENCY_SYMBOL = '₹';

/**
 * Format a numeric value as INR currency string (e.g. ₹1,299).
 */
export function formatPrice(amount) {
  const num = Number(amount);
  if (Number.isNaN(num)) return `${CURRENCY_SYMBOL}0`;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: num % 1 === 0 ? 0 : 2,
  }).format(num);
}

/**
 * Return the active selling price for a product.
 */
export function getEffectivePrice(product) {
  if (!product) return 0;
  const disc = Number(product.discountPrice);
  const base = Number(product.price);
  if (disc > 0 && disc < base) return disc;
  return base || 0;
}

/**
 * Return percentage discount (integer) or 0 if no discount applies.
 */
export function getDiscountPercent(price, discountPrice) {
  const base = Number(price);
  const disc = Number(discountPrice);
  if (!base || !disc || disc >= base) return 0;
  return Math.round(((base - disc) / base) * 100);
}

/**
 * Crisp inline SVG fallback image (never fails offline or on broken URLs).
 */
export const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" fill="none">
      <rect width="600" height="450" fill="#F1F5F9"/>
      <rect x="210" y="145" width="180" height="130" rx="16" stroke="#CBD5E1" stroke-width="4" fill="#FFFFFF"/>
      <circle cx="262" cy="192" r="16" fill="#E2E8F0"/>
      <path d="M226 258l48-48 34 34 26-26 40 40H226z" fill="#CBD5E1"/>
      <text x="300" y="318" text-anchor="middle" font-family="system-ui,sans-serif" font-size="18" font-weight="600" fill="#64748B">Mr.Designer Print</text>
    </svg>`
  );

/**
 * Shipping threshold & default fee (static frontend placeholder).
 */
export const FREE_SHIPPING_THRESHOLD = 999;
export const STANDARD_SHIPPING_FEE = 79;
