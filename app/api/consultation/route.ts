import { createServerAnonClient } from '@/lib/supabase/server';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import { fingerprint, isDuplicate } from '@/lib/dedupe';
import { jsonError, jsonOk } from '@/lib/api-response';
import {
  isNonEmpty,
  isValidIranPhone,
  readJsonBody,
  sanitizeText,
} from '@/lib/validation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type ConsultationBody = {
  name?: unknown;
  phone?: unknown;
  farmName?: unknown;
  herdSize?: unknown;
  city?: unknown;
  message?: unknown;
  website?: unknown;
};

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = rateLimit(`consultation:${ip}`, MAX_PER_WINDOW, WINDOW_MS);
  if (!rl.allowed) {
    return jsonError('Too many requests. Please try again later.', 429, {
      retryAfterSec: rl.retryAfterSec,
    });
  }

  const bodyResult = await readJsonBody<ConsultationBody>(request);
  if (!bodyResult.ok) {
    return jsonError(bodyResult.error, 400);
  }

  const raw = bodyResult.data;

  if (typeof raw.website === 'string' && raw.website.trim() !== '') {
    return jsonOk();
  }

  const name = sanitizeText(raw.name, 120);
  const phone = sanitizeText(raw.phone, 20);
  const farmName = sanitizeText(raw.farmName, 150);
  const herdSize = sanitizeText(raw.herdSize, 40);
  const city = sanitizeText(raw.city, 80);
  const message = sanitizeText(raw.message, 2000);

  if (!isNonEmpty(name, 2) || !isValidIranPhone(phone)) {
    return jsonError('Invalid input', 400);
  }

  // Duplicate submission guard (same phone + message within 2 minutes)
  const dedupeKey = fingerprint('consultation', ip, phone, message, farmName);
  if (isDuplicate(dedupeKey)) {
    // Idempotent success — avoid creating a second row
    return jsonOk({ duplicate: true });
  }

  const subject = `Consultation | ${farmName || name}`;
  const messageBody = [
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Farm: ${farmName}`,
    `Herd: ${herdSize}`,
    `City: ${city}`,
    message ? `Message: ${message}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  let supabaseOk = false;
  let sheetOk = false;

  try {
    const supabase = createServerAnonClient();
    const { error } = await supabase.from('messages').insert([
      {
        name,
        email: phone,
        subject,
        message: messageBody,
        status: 'unread',
      },
    ]);
    if (!error) {
      supabaseOk = true;
    } else {
      console.error('[consultation] supabase insert failed', error.code ?? error.message);
    }
  } catch (err) {
    console.error(
      '[consultation] supabase exception',
      err instanceof Error ? err.message : 'unknown'
    );
  }

  const scriptUrl =
    process.env.GOOGLE_SCRIPT_URL || process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;
  if (scriptUrl) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8_000);
      const res = await fetch(scriptUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          farmName,
          herdSize,
          city,
          message,
          timestamp: new Date().toISOString(),
          source: 'website-consultation',
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (res.ok) {
        try {
          const json = (await res.json()) as { ok?: boolean };
          sheetOk = json?.ok !== false;
        } catch {
          sheetOk = res.status >= 200 && res.status < 300;
        }
      }
    } catch (err) {
      console.error(
        '[consultation] google script failed',
        err instanceof Error ? err.name : 'unknown'
      );
    }
  }

  if (supabaseOk || sheetOk) {
    return jsonOk({ persisted: { supabase: supabaseOk, sheet: sheetOk } });
  }

  return jsonError('Unable to save submission. Please try again later.', 503);
}
