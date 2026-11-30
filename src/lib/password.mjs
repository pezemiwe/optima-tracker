/* Password helpers for the sign-up, reset and change forms. */
export const MIN_LENGTH = 12;
const LOWER = 'abcdefghijkmnopqrstuvwxyz';
const UPPER = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const DIGITS = '23456789';
const SYMBOLS = '-_.!@#$%*';

/* A random password, 16 characters, with each kind of character present. Uses the browser's secure random source. */
export function generatePassword(length = 16, random = (n) => { const a = new Uint32Array(1); let x; do { crypto.getRandomValues(a); x = a[0]; } while (x >= Math.floor(4294967296 / n) * n); return x % n; }) {
  const sets = [LOWER, UPPER, DIGITS, SYMBOLS];
  const all = sets.join('');
  const out = sets.map((s) => s[random(s.length)]);
  while (out.length < length) out.push(all[random(all.length)]);
  for (let i = out.length - 1; i > 0; i--) { const j = random(i + 1); [out[i], out[j]] = [out[j], out[i]]; }
  return out.join('');
}

/* 0 to 4. Length counts most; variety adds a little. Not a promise of strength: the server decides what is accepted. */
export function strength(password) {
  const p = password || '';
  if (p.length < MIN_LENGTH) return p.length === 0 ? 0 : 1;
  if (new Set(p).size < 5) return 1;
  let kinds = 0;
  if (/[a-z]/.test(p)) kinds++; if (/[A-Z]/.test(p)) kinds++; if (/[0-9]/.test(p)) kinds++; if (/[^a-zA-Z0-9]/.test(p)) kinds++;
  if (p.length >= 16 && kinds >= 3) return 4;
  if (p.length >= 16 || (p.length >= 14 && kinds >= 3)) return 3;
  return 2;
}
export const STRENGTH_LABEL = ['', 'Too weak', 'Fair', 'Strong', 'Very strong'];
