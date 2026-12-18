/**
 * Servicio de validación, formato tipo comanda y redirección a WhatsApp (wa.me).
 */
import { formatMoney } from "../utils/formatters.js";

export function buildWhatsAppUrl(phone, message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(phone, message) {
  const url = buildWhatsAppUrl(phone, message);
  window.open(url, "_blank", "noopener,noreferrer");
}

export function validateOrderForWhatsApp({ items, orderMeta }) {
  if (!Array.isArray(items) || items.length === 0) {
    return { valid: false, error: "Agrega al menos un producto a tu pedido.", field: null };
  }
  if (orderMeta.mode === "table" && !orderMeta.tableNumber) {
    return { valid: false, error: "Selecciona tu número de mesa.", field: "table" };
  }
  if (orderMeta.mode === "delivery" && !String(orderMeta.address || "").trim()) {
    return {
      valid: false,
      error: "Ingresa tu dirección o referencia para el delivery.",
      field: "address",
    };
  }
  return { valid: true, error: "", field: null };
}

export function buildOrderMessage({ brandName, currencySymbol = "S/", items, totalAmount, orderMeta, packaging = null }) {
  let header = "*PEDIDO PARA LLEVAR*";
  if (orderMeta.mode === "table") {
    header = `*PEDIDO EN MESA - MESA ${orderMeta.tableNumber}*`;
  } else if (orderMeta.mode === "delivery") {
    header = "*PEDIDO DELIVERY*";
  }

  const lines = items.map((item) => {
    const mainLine = `• ${item.qty}x ${item.name} (${formatMoney(item.subtotal, currencySymbol)})`;
    const customParts = [
      ...(Array.isArray(item.options) ? item.options : []),
      item.note ? `Nota: ${item.note}` : "",
    ].filter(Boolean);

    if (customParts.length === 0) {
      return mainLine;
    }
    return `${mainLine}\n  ↳ ${customParts.join(" · ")}`;
  });

  if (packaging?.enabled && packaging.total > 0) {
    if (packaging.taperQty > 0) {
      lines.push(`• ${packaging.taperQty}x Táper para llevar (${formatMoney(packaging.taperTotal, currencySymbol)})`);
    }
    if (packaging.vasoQty > 0) {
      lines.push(`• ${packaging.vasoQty}x Vaso para llevar (${formatMoney(packaging.vasoTotal, currencySymbol)})`);
    }
  }

  const details = [
    `*Total:* ${formatMoney(totalAmount, currencySymbol)}`,
    `*Pago:* ${orderMeta.paymentMethod || "Efectivo"}`,
  ];

  const customerName = String(orderMeta.customerName || "").trim();
  const address = String(orderMeta.address || "").trim();
  const notes = String(orderMeta.notes || "").trim();

  if (customerName) {
    details.push(`*Cliente:* ${customerName}`);
  }
  if (orderMeta.mode === "delivery" && address) {
    details.push(`*Dirección:* ${address}`);
  }
  if (notes) {
    details.push(`*Nota:* ${notes}`);
  }

  return [
    header,
    "-------------------------",
    ...lines,
    "-------------------------",
    ...details,
    "",
    `_Enviado desde Carta Digital ${brandName}_`,
  ].join("\n");
}
