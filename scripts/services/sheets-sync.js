/**
 * Sincronización opcional con Google Sheets publicado como CSV (columnas: id,precio,disponible).
 * Permanece inactivo hasta activar FEATURES.googleSheetsSyncEnabled y STORE_CONFIG.googleSheetsCsvUrl.
 */

function parseCell(raw) {
  return String(raw ?? "")
    .trim()
    .replace(/^"|"$/g, "")
    .trim();
}

function parseAvailability(raw) {
  const normalized = parseCell(raw).toLowerCase();
  if (!normalized) {
    return undefined;
  }
  if (["no", "false", "0", "agotado", "off"].includes(normalized)) {
    return false;
  }
  if (["si", "sí", "true", "1", "disponible", "on"].includes(normalized)) {
    return true;
  }
  return undefined;
}

function parsePrice(raw) {
  const cleaned = parseCell(raw).replace(",", ".");
  if (!cleaned) {
    return undefined;
  }
  const num = Number(cleaned);
  return Number.isFinite(num) && num > 0 ? num : undefined;
}

export function parseSheetsCsv(csvText) {
  const overrides = new Map();
  const lines = String(csvText || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  lines.forEach((line, index) => {
    const separator = line.includes(";") && !line.includes(",") ? ";" : ",";
    const cols = line.split(separator).map(parseCell);
    const id = cols[0];
    if (!id) {
      return;
    }
    if (index === 0 && id.toLowerCase() === "id") {
      return;
    }

    const price = parsePrice(cols[1]);
    const available = parseAvailability(cols[2]);

    if (price !== undefined || available !== undefined) {
      overrides.set(id, { price, available });
    }
  });

  return overrides;
}

export function applySheetOverrides(menuItems, overridesMap) {
  let updatedCount = 0;
  if (!(overridesMap instanceof Map) || overridesMap.size === 0) {
    return updatedCount;
  }

  menuItems.forEach((item) => {
    const patch = overridesMap.get(item.id);
    if (!patch) {
      return;
    }
    let changed = false;
    if (patch.price !== undefined && patch.price !== item.price) {
      item.price = patch.price;
      changed = true;
    }
    if (patch.available !== undefined && patch.available !== item.available) {
      item.available = patch.available;
      changed = true;
    }
    if (changed) {
      updatedCount += 1;
    }
  });

  return updatedCount;
}

export async function syncMenuFromGoogleSheets({ csvUrl, menuItems, timeoutMs = 3500 }) {
  const cleanUrl = String(csvUrl || "").trim();
  if (!cleanUrl || typeof fetch !== "function") {
    return { synced: false, updatedCount: 0 };
  }

  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

  try {
    const response = await fetch(cleanUrl, {
      cache: "no-store",
      signal: controller?.signal,
    });
    if (!response.ok) {
      return { synced: false, updatedCount: 0 };
    }
    const csvText = await response.text();
    const overrides = parseSheetsCsv(csvText);
    const updatedCount = applySheetOverrides(menuItems, overrides);
    return { synced: true, updatedCount };
  } catch {
    return { synced: false, updatedCount: 0 };
  } finally {
    if (timer) {
      clearTimeout(timer);
    }
  }
}
