import { createServerAnonClient } from '@/lib/supabase/server';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import { fingerprint, isDuplicate } from '@/lib/dedupe';
import { jsonError, jsonOk } from '@/lib/api-response';
import {
  isNonEmpty,
  isValidEmail,
  readJsonBody,
  sanitizeText,
} from '@/lib/validation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type ContactBody = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
};

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = rateLimit(`contact:${ip}`, MAX_PER_WINDOW, WINDOW_MS);
  if (!rl.allowed) {
    return jsonError('Too many requests. Please try again later.', 429, {
      retryAfterSec: rl.retryAfterSec,
    });
  }

  const bodyResult = await readJsonBody<ContactBody>(request);
  if (!bodyResult.ok) {
    return jsonError(bodyResult.error, 400);
  }

  const raw = bodyResult.data;

  if (typeof raw.website === 'string' && raw.website.trim() !== '') {
    return jsonOk();
  }

  const name = sanitizeText(raw.name, 120);
  const email = sanitizeText(raw.email, 254);
  const subject = sanitizeText(raw.subject, 200);
  const message = sanitizeText(raw.message, 3000);

  if (!isNonEmpty(name, 2) || !isValidEmail(email) || !isNonEmpty(message, 5)) {
    return jsonError('Invalid input', 400);
  }

  const dedupeKey = fingerprint('contact', ip, email, subject, message);
  if (isDuplicate(dedupeKey)) {
    return jsonOk({ duplicate: true });
  }

  try {
    const supabase = createServerAnonClient();
    const { error } = await supabase.from('messages').insert([
      {
        name,
        email,
        subject: subject || 'Contact form',
        message,
        status: 'unread',
      },
    ]);

    if (error) {
      console.error('[contact] supabase insert failed', error.code ?? error.message);
      return jsonError('Unable to save message.', 503);
    }

    return jsonOk();
  } catch (err) {
    console.error('[contact] exception', err instanceof Error ? err.message : 'unknown');
    return jsonError('Unable to save message.', 503);
  }
}
