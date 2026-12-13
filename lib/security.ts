export function sanitizeText(value: string, max = 2000): string {
  return value.replace(/[<>]/g, '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max);
}
export function isValidEmail(v: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
}
export function isValidPhone(v: string): boolean {
  const d = v.replace(/\D/g, '');
  return d.length >= 7 && d.length <= 15;
}
export function canSubmitForm(cooldownMs = 12000): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const last = Number(localStorage.getItem('lyan-last-submit') || 0);
    const now = Date.now();
    if (now - last < cooldownMs) return false;
    localStorage.setItem('lyan-last-submit', String(now));
    return true;
  } catch { return true; }
}