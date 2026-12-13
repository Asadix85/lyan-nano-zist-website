/**
 * Lightweight pure-function smoke tests (no Next runtime required).
 * Run: node scripts/smoke-validation.mjs
 */

function sanitizeText(input, maxLen) {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function isValidEmail(email) {
  if (!email || email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidIranPhone(phone) {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  return /^(?:\+98|0)?9\d{9}$/.test(cleaned) || /^\+?[\d\s\-]{8,16}$/.test(cleaned);
}

function fingerprint(...parts) {
  const s = parts.join('|').toLowerCase();
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  }
  return `fp_${h >>> 0}_${s.length}`;
}

let failed = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error('FAIL:', msg);
    failed += 1;
  } else {
    console.log('OK:', msg);
  }
}

assert(sanitizeText('  hello\u0000  ', 10) === 'hello', 'sanitize strips control chars');
assert(sanitizeText('x'.repeat(100), 5) === 'xxxxx', 'sanitize truncates');
assert(isValidEmail('a@b.co') === true, 'valid email');
assert(isValidEmail('not-an-email') === false, 'invalid email');
assert(isValidIranPhone('09121234567') === true, 'iran mobile');
assert(isValidIranPhone('123') === false, 'short phone invalid');
assert(fingerprint('a', 'b') === fingerprint('a', 'b'), 'fingerprint stable');
assert(fingerprint('a', 'b') !== fingerprint('a', 'c'), 'fingerprint differs');

if (failed) {
  console.error(`\n${failed} test(s) failed`);
  process.exit(1);
}
console.log('\nAll smoke validation tests passed');
