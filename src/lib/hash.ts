/** Normalise question text so trivially different copies are caught as duplicates. */
export function normalise(s: string): string {
  return s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

/** FNV-1a 32-bit hash, hex encoded. */
export function fnv(str: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

export function questionHash(subject: string, text: string, options: Record<string, string>): string {
  return fnv(normalise(subject) + '|' + normalise(text) + '|' + ['A', 'B', 'C', 'D'].map((k) => normalise(options[k] ?? '')).join('|'));
}

/** PIN hashing – SHA-256 when available (secure contexts), otherwise FNV with salt rounds. */
export async function hashPin(pin: string): Promise<string> {
  const salted = 'jamb-prep::' + pin;
  try {
    if (globalThis.crypto?.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salted));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
  } catch {
    /* fall through */
  }
  let h = salted;
  for (let i = 0; i < 500; i++) h = fnv(h + i);
  return 'f:' + h;
}
