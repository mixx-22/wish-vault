import { withPrefix } from "gatsby";

export const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><rect width="160" height="160" fill="#dff2f1"/>' +
      '<rect x="40" y="70" width="80" height="55" fill="#d52729"/><rect x="34" y="55" width="92" height="20" fill="#d52729"/>' +
      '<rect x="74" y="55" width="12" height="70" fill="#f3d27a"/><path d="M80 55c-18-22-36-6-18 0zM80 55c18-22 36-6 18 0z" fill="#f3d27a"/></svg>',
  );

/** Lowercase, trim, collapse spaces — so "  sample   FOX " matches "Sample Fox". */
export const norm = (s) => String(s).trim().toLowerCase().replace(/\s+/g, " ");

export function safeUrl(u) {
  try {
    const x = new URL(u);
    return /^https?:$/.test(x.protocol) ? x.href : "";
  } catch {
    return "";
  }
}

export function visibleWishItems(wishList) {
  return wishList.filter((item) => {
    const name = String(item.itemName ?? "").trim();
    return name !== "" && name.toLowerCase() !== "n/a";
  });
}

/** Web URLs are used as-is. Anything else is a file in /static (e.g. "images/mouse.jpg"). */
export function resolvePicture(p) {
  if (!p) return PLACEHOLDER;
  if (/^(https?:)?\/\//i.test(p) || p.startsWith("data:")) return p;
  return withPrefix("/" + p.replace(/^\/+/, ""));
}

/** Generate a stable six-digit lookup code for a code name. */
export function accessCodeFor(codeName) {
  let hash = 2166136261;
  for (const character of String(codeName)) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  const base = (hash >>> 0) % 900000;
  return String(100000 + base);
}
