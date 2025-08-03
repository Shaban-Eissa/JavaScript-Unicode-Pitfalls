/**
 * Safe slice for JavaScript strings that avoids breaking Unicode characters.
 * Works at the code point level using string iteration.
 */
export function safeHead(str, n) {
  return [...str].slice(0, n).join("");
}
