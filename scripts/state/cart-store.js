/**
 * Estado global del carrito con variantes por producto, notas y persistencia en localStorage.
 */
import { PACKAGING_PRICES, getPackagingNeedsForCategory } from "../data/store-data.js";

const CART_STORAGE_KEY = "mardonio_cart_state_v3";

function safeReadStorage() {
  try {
    if (typeof localStorage === "undefined") {
      return null;
    }
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function safeWriteStorage(payload) {
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(payload));
    }
  } catch {
    // Ignorar errores de cuota o modo privado
  }
}

function normalizeOptions(options) {
  if (!Array.isArray(options)) {
    return [];
  }
  return options
    .map((opt) => String(opt || "").trim())
    .filter(Boolean);
}

export function buildLineKey(id, options = [], note = "") {
  const cleanOptions = normalizeOptions(options).join("|").toLowerCase();
  const cleanNote = String(note || "").trim().toLowerCase();
  return `${id}__${cleanOptions}__${cleanNote}`;
}

export function createCartStore({ menuItems, defaultPayment = "Efectivo", initialTable = null }) {
  const catalogById = new Map(menuItems.map((item) => [item.id, item]));
  const listeners = new Set();

  const saved = safeReadStorage();
  const validSavedItems = Array.isArray(saved?.items)
    ? saved.items.filter((entry) => {
        const product = catalogById.get(entry?.id);
        return Boolean(product && product.available !== false && Number(entry?.qty) > 0);
      })
    : [];

  const defaultMeta = {
    mode: initialTable ? "table" : "pickup",
    tableNumber: initialTable || null,
    paymentMethod: defaultPayment,
    customerName: "",
    address: "",
    notes: "",
  };

  const state = {
    items: validSavedItems.map((entry) => {
      const options = normalizeOptions(entry.options);
      const note = String(entry.note || "").trim();
      const extraPrice = Math.max(0, Number(entry.extraPrice) || 0);
      return {
        lineKey: entry.lineKey || buildLineKey(entry.id, options, note),
        id: entry.id,
        qty: Math.floor(Number(entry.qty)),
        options,
        note,
        extraPrice,
      };
    }),
    orderMeta: {
      ...defaultMeta,
      ...(saved?.orderMeta && typeof saved.orderMeta === "object" ? saved.orderMeta : {}),
    },
  };

  if (initialTable) {
    state.orderMeta.mode = "table";
    state.orderMeta.tableNumber = initialTable;
  }

  function persistAndNotify() {
    safeWriteStorage({
      items: state.items,
      orderMeta: state.orderMeta,
    });
    const snapshot = getSnapshot();
    listeners.forEach((listener) => listener(snapshot));
  }

  function enrichLine(entry) {
    const product = catalogById.get(entry.id);
    if (!product || product.available === false) {
      return null;
    }
    const extraPrice = Math.max(0, Number(entry.extraPrice) || 0);
    const unitPrice = product.price + extraPrice;
    return {
      ...product,
      lineKey: entry.lineKey,
      qty: entry.qty,
      options: [...entry.options],
      note: entry.note,
      extraPrice,
      unitPrice,
      subtotal: unitPrice * entry.qty,
    };
  }

  function getItems() {
    return state.items.map(enrichLine).filter(Boolean);
  }

  function getLineByKey(lineKey) {
    const entry = state.items.find((item) => item.lineKey === lineKey);
    return entry ? enrichLine(entry) : null;
  }

  function getItemQty(itemId) {
    return state.items.reduce((sum, entry) => (entry.id === itemId ? sum + entry.qty : sum), 0);
  }

  function getTotalQty() {
    return getItems().reduce((sum, item) => sum + item.qty, 0);
  }

  function getItemsSubtotal() {
    return getItems().reduce((sum, item) => sum + item.subtotal, 0);
  }

  function getPackagingSummary() {
    const enabled = state.orderMeta.mode === "pickup" || state.orderMeta.mode === "delivery";
    if (!enabled) {
      return { enabled: false, taperQty: 0, vasoQty: 0, taperTotal: 0, vasoTotal: 0, total: 0 };
    }
    let taperQty = 0;
    let vasoQty = 0;
    for (const item of getItems()) {
      const needs = getPackagingNeedsForCategory(item.category);
      taperQty += needs.taper * item.qty;
      vasoQty += needs.vaso * item.qty;
    }
    const taperTotal = taperQty * PACKAGING_PRICES.taper.price;
    const vasoTotal = vasoQty * PACKAGING_PRICES.vaso.price;
    return {
      enabled: true,
      taperQty,
      vasoQty,
      taperTotal,
      vasoTotal,
      total: taperTotal + vasoTotal,
    };
  }

  function getTotalAmount() {
    return getItemsSubtotal() + getPackagingSummary().total;
  }

  function getOrderMeta() {
    return { ...state.orderMeta };
  }

  function getSnapshot() {
    return {
      items: getItems(),
      totalQty: getTotalQty(),
      itemsSubtotal: getItemsSubtotal(),
      packaging: getPackagingSummary(),
      totalAmount: getTotalAmount(),
      orderMeta: getOrderMeta(),
    };
  }

  function addItem(itemId, { options = [], note = "", extraPrice = 0 } = {}) {
    const product = catalogById.get(itemId);
    if (!product || product.available === false) {
      return null;
    }
    const cleanOptions = normalizeOptions(options);
    const cleanNote = String(note || "").trim();
    const safeExtraPrice = Math.max(0, Number(extraPrice) || 0);
    const lineKey = buildLineKey(itemId, cleanOptions, cleanNote);

    const existing = state.items.find((entry) => entry.lineKey === lineKey);
    if (existing) {
      existing.qty += 1;
    } else {
      state.items.push({
        lineKey,
        id: itemId,
        qty: 1,
        options: cleanOptions,
        note: cleanNote,
        extraPrice: safeExtraPrice,
      });
    }
    persistAndNotify();
    return product;
  }

  function updateLineQty(lineKey, delta) {
    const idx = state.items.findIndex((entry) => entry.lineKey === lineKey);
    if (idx === -1) {
      return;
    }
    state.items[idx].qty += delta;
    if (state.items[idx].qty <= 0) {
      state.items.splice(idx, 1);
    }
    persistAndNotify();
  }

  function decrementItem(itemId) {
    for (let i = state.items.length - 1; i >= 0; i -= 1) {
      if (state.items[i].id === itemId) {
        updateLineQty(state.items[i].lineKey, -1);
        return;
      }
    }
  }

  function updateLineCustomization(oldLineKey, { options = [], note = "", extraPrice = 0 } = {}) {
    const idx = state.items.findIndex((entry) => entry.lineKey === oldLineKey);
    if (idx === -1) {
      return null;
    }
    const current = state.items[idx];
    const cleanOptions = normalizeOptions(options);
    const cleanNote = String(note || "").trim();
    const safeExtraPrice = Math.max(0, Number(extraPrice) || 0);
    const newLineKey = buildLineKey(current.id, cleanOptions, cleanNote);

    if (newLineKey === oldLineKey) {
      current.options = cleanOptions;
      current.note = cleanNote;
      current.extraPrice = safeExtraPrice;
      persistAndNotify();
      return current;
    }

    const duplicateIdx = state.items.findIndex(
      (entry, entryIdx) => entryIdx !== idx && entry.lineKey === newLineKey
    );

    if (duplicateIdx !== -1) {
      const merged = state.items[duplicateIdx];
      merged.qty += current.qty;
      state.items.splice(idx, 1);
      persistAndNotify();
      return merged;
    }

    current.lineKey = newLineKey;
    current.options = cleanOptions;
    current.note = cleanNote;
    current.extraPrice = safeExtraPrice;
    persistAndNotify();
    return current;
  }

  function clearCart() {
    state.items = [];
    state.orderMeta.notes = "";
    persistAndNotify();
  }

  function setOrderMeta(patch) {
    state.orderMeta = {
      ...state.orderMeta,
      ...patch,
    };
    persistAndNotify();
  }

  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  return {
    getItems,
    getLineByKey,
    getItemQty,
    getTotalQty,
    getTotalAmount,
    getOrderMeta,
    getSnapshot,
    addItem,
    updateLineQty,
    decrementItem,
    updateLineCustomization,
    clearCart,
    setOrderMeta,
    subscribe,
  };
}
