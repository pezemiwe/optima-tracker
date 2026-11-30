'use strict';
/* Password policy: long, not obviously guessable. Length matters more than symbols, so there are no composition rules. */
const MIN_LENGTH = 12;
const MAX_LENGTH = 200;
const COMMON = new Set(['password', 'password1', 'password123', 'qwerty', 'qwertyuiop', 'letmein', 'welcome', 'admin', 'iloveyou', 'monkey', 'dragon', 'football', 'baseball', 'abc123', '123456', '12345678', '123456789', '1234567890', '111111', 'sunshine', 'princess', 'trustno1', 'whatever', 'changeme', 'passw0rd', 'master', 'shadow', 'superman', 'zaq12wsx', 'nigeria', 'lagos', 'abuja']);

function weakReason(password, email) {
  const p = password.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (new Set(password).size < 5) return 'Use a password with more variety. This one repeats the same few characters.';
  if (COMMON.has(p) || [...COMMON].some((c) => c.length >= 6 && p.replace(/[0-9]+$/, '') === c)) return 'That password is too common. Choose a longer, less predictable one or use the suggested password.';
  if (/^(0123456789|1234567890|abcdefghij|qwertyuiopas|asdfghjklzxc)/.test(p) || /^(.)\1+$/.test(p)) return 'That password is a simple sequence. Choose a less predictable one.';
  const local = String(email || '').split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
  if (local.length >= 4 && p.includes(local)) return 'The password must not contain your email name.';
  return null;
}

module.exports = { MIN_LENGTH, MAX_LENGTH, weakReason };
