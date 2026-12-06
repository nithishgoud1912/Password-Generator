const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const digits = '0123456789';
const symbols = '!@#$%^&*()_+[]{}~`';

function randomIndex(size) {
  const limit = 256 - 256 % size;
  const byte = new Uint8Array(1);
  do {
    globalThis.crypto.getRandomValues(byte);
  } while (byte[0] >= limit);
  return byte[0] % size;
}

export function generatePassword(length, includeNumbers, includeSymbols) {
  const groups = [letters, ...(includeNumbers ? [digits] : []), ...(includeSymbols ? [symbols] : [])];
  if (!Number.isInteger(length) || length < groups.length || length > 50) throw new RangeError('Invalid password length');

  const pick = (characters) => characters[randomIndex(characters.length)];
  const pool = groups.join('');
  // Reject candidates without all selected character categories to keep the distribution uniform.
  while (true) {
    const candidate = Array.from({ length }, () => pick(pool)).join('');
    if (groups.every((group) => [...candidate].some((character) => group.includes(character)))) return candidate;
  }
}
