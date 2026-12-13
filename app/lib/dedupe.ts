/**
 * Short-window duplicate submission guard (in-memory).
 * Complements rate limiting: same payload fingerprint within TTL is treated as duplicate.
 *
 * Same multi-instance limitation as rate-limit.ts — document for production Redis if needed.
 */

type DedupeEntry = { expiresAt: number };

const store = new Map<string, DedupeEntry>();
const DEFAULT_TTL_MS = 120_000; // 2 minutes

function cleanup(now: number) {
  if (store.size < 200) return;
  for (const [k, v] of store.entries()) {
    if (v.expiresAt <= now) store.delete(k);
  }
}

/** Simple non-crypto hash for fingerprinting (not for security secrets). */
export function fingerprint(...parts: string[]): string {
  const s = parts.join('|').toLowerCase();
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  }
  return `fp_${h >>> 0}_${s.length}`;
}

/**
 * Returns true if this key was already seen within TTL (duplicate).
 * First call registers the key and returns false.
 */
export function isDuplicate(key: string, ttlMs = DEFAULT_TTL_MS): boolean {
  const now = Date.now();
  cleanup(now);
  const existing = store.get(key);
  if (existing && existing.expiresAt > now) {
    return true;
  }
  store.set(key, { expiresAt: now + ttlMs });
  return false;
}
