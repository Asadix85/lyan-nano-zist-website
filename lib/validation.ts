/**
 * Server-side input validation helpers (no external schema library).
 */

const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function sanitizeText(input: unknown, maxLen: number): string {
  if (typeof input !== 'string') return '';
  return input.replace(CONTROL_CHARS, '').trim().slice(0, maxLen);
}

export function isValidEmail(email: string): boolean {
  if (!email || email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function isValidIranPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  return /^(?:\+98|0)?9\d{9}$/.test(cleaned) || /^\+?[\d\s\-]{8,16}$/.test(cleaned);
}

export function isNonEmpty(value: string, min = 1): boolean {
  return value.trim().length >= min;
}

/** Reject oversized JSON bodies early */
export const MAX_BODY_BYTES = 16_384; // 16 KB enough for contact/consultation forms

export async function readJsonBody<T = unknown>(
  request: Request
): Promise<{ ok: true; data: T } | { ok: false; error: string }> {
  const contentLength = request.headers.get('content-length');
  if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
    return { ok: false, error: 'Payload too large' };
  }

  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return { ok: false, error: 'Payload too large' };
    }
    if (!text.trim()) {
      return { ok: false, error: 'Empty body' };
    }
    const data = JSON.parse(text) as T;
    return { ok: true, data };
  } catch {
    return { ok: false, error: 'Invalid JSON' };
  }
}
