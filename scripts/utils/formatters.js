/**
 * Utilidades de formateo, sanitización HTML y lectura de mesa por URL.
 */

export function formatMoney(amount, symbol = "S/") {
  return `${symbol} ${Number(amount || 0).toFixed(2)}`;
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function normalizeWaPhone(raw, fallback = "") {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 9 && digits.startsWith("9")) {
    return `51${digits}`;
  }
  return digits || fallback;
}

export function getTableFromUrl(maxTables = 8) {
  if (typeof window === "undefined") {
    return null;
  }
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("mesa");
  if (!raw) {
    return null;
  }
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > maxTables) {
    return null;
  }
  return parsed;
}
