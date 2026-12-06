export function detectScheme(pan) {
  const d = String(pan).replace(/\D/g, '');
  if (/^4/.test(d)) return 'visa';
  if (/^5[1-5]/.test(d)) return 'mastercard';
  if (/^50780[3-9]/.test(d)) return 'meeza';
  return 'unknown';
}
