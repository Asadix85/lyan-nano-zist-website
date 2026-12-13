/**
 * ابزارهای امنیتی سمت کلاینت برای فرم‌ها
 */

/** محدود کردن طول و حذف کاراکترهای کنترلی خطرناک */
export function sanitizeText(input: string, maxLen = 2000): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
}

export function isValidIranPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  return /^(?:\+98|0)?9\d{9}$/.test(cleaned) || /^\+?[\d\s\-]{8,16}$/.test(cleaned);
}

/** Rate limit سمت کلاینت — فقط برای UX؛ محدودیت واقعی در API سمت سرور اعمال می‌شود */
const RATE_KEY = 'lyan-form-rate';

export function canSubmitForm(minIntervalMs = 15000): boolean {
  try {
    const last = Number(localStorage.getItem(RATE_KEY) || 0);
    if (Date.now() - last < minIntervalMs) return false;
    localStorage.setItem(RATE_KEY, String(Date.now()));
    return true;
  } catch {
    return true;
  }
}
