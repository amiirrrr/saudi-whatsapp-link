// saudi-whatsapp-link — build correct wa.me links for Saudi business numbers.
// MIT licensed. No dependencies; works in Node and the browser.

const ARABIC_DIGITS = { '٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9' };

/**
 * Normalize a Saudi mobile number to international digits (9665XXXXXXXX).
 * Accepts 05xxxxxxxx, 5xxxxxxxx, +9665xxxxxxxx, 009665xxxxxxxx,
 * spaces/dashes/parentheses, and Arabic-Indic digits (٠٥...).
 * Returns null when the number is not a valid Saudi mobile.
 */
export function normalizeSaudiMobile(input) {
  if (input == null) return null;
  let digits = String(input).replace(/[٠-٩]/g, (d) => ARABIC_DIGITS[d]).replace(/\D/g, '');
  if (digits.startsWith('00966')) digits = digits.slice(2);
  if (digits.startsWith('966')) digits = digits.slice(3);
  if (digits.startsWith('0')) digits = digits.slice(1);
  if (!/^5\d{8}$/.test(digits)) return null;
  return '966' + digits;
}

/**
 * Build a wa.me link, optionally with a prefilled message.
 * Returns null for an invalid number instead of a broken link.
 */
export function whatsappLink(number, message = '') {
  const normalized = normalizeSaudiMobile(number);
  if (!normalized) return null;
  const text = String(message ?? '').trim();
  return `https://wa.me/${normalized}` + (text ? `?text=${encodeURIComponent(text)}` : '');
}
