/**
 * Controlador de interfaz del carrito y mini-checkout (En mesa / Para llevar / Delivery).
 */
import { escapeHtml, formatMoney } from "../utils/formatters.js";
import {
  buildOrderMessage,
  openWhatsApp,
  validateOrderForWhatsApp,
} from "../services/whatsapp-service.js";

const ORDER_MODES = [
  { id: "table", label: "En mesa" },
  { id: "pickup", label: "Para llevar" },
  { id: "delivery", label: "Delivery" },
];

export function createCartUI({ store, config, onToast, getPhone, onEditLine, onShowQrOrder }) {
  const navCountEl = document.getElementById("nav-cart-count");
  const tableBannerEl = document.getElementById("table-banner");
  const itemsListEl = document.getElementById("cart-items-list");
  const checkoutFieldsEl = document.getElementById("cart-checkout-fields");
  const totalAmountEl = document.getElementById("cart-total-amount");
  const sendBtnEl = document.getElementById("btn-send-wa-order");
  const clearBtnEl = document.getElementById("btn-clear-cart");

  function updateBadgeAndBanner(snapshot) {
    if (navCountEl) {
      navCountEl.textContent = String(snapshot.totalQty);
    }
    if (tableBannerEl) {
      const { mode, tableNumber } = snapshot.orderMeta;
      if (mode === "table" && tableNumber) {
        tableBannerEl.hidden = false;
        tableBannerEl.textContent = `Mesa ${tableNumber} · Arma tu pedido aquí y muestra el QR al mozo`;
      } else {
        tableBannerEl.hidden = true;
      }
    }
    if (sendBtnEl) {
      const isTableMode = snapshot.orderMeta.mode === "table";
      sendBtnEl.textContent = isTableMode ? "Mostrar QR al mozo" : "Enviar Pedido por WhatsApp";
      sendBtnEl.className = isTableMode ? "btn-primary-gold" : "btn-primary-wa";
    }
  }

  function renderCartItems(snapshot) {
    if (!itemsListEl || !totalAmountEl) {
      return;
    }
    if (snapshot.items.length === 0) {
      itemsListEl.innerHTML = `<p class="config-hint">Aún no agregas productos. Elige tus platos favoritos desde la carta.</p>`;
      totalAmountEl.textContent = formatMoney(0, config.currencySymbol);
      return;
    }

    const rowsHtml = snapshot.items
      .map((entry) => {
        const lineKeyAttr = escapeHtml(entry.lineKey);
        const detailParts = [
          ...entry.options.map((opt) => escapeHtml(opt)),
          entry.note ? `Nota: ${escapeHtml(entry.note)}` : "",
        ].filter(Boolean);

        const detailHtml =
          detailParts.length > 0
            ? `<div class="cart-item-meta">${detailParts.join(" · ")}</div>`
            : "";

        return `
        <div class="cart-row">
          <div class="cart-row-info">
            <strong>${escapeHtml(entry.name)}</strong>
            ${detailHtml}
            <div class="cart-row-sub">
              <span>${formatMoney(entry.subtotal, config.currencySymbol)}</span>
              <button type="button" class="btn-edit-line" data-edit-line="${lineKeyAttr}">Editar</button>
            </div>
          </div>
          <div class="cart-row-qty">
            <button type="button" class="qty-btn" data-line-key="${lineKeyAttr}" data-delta="-1" aria-label="Restar">-</button>
            <span>${entry.qty}</span>
            <button type="button" class="qty-btn" data-line-key="${lineKeyAttr}" data-delta="1" aria-label="Sumar">+</button>
          </div>
        </div>
      `;
      })
      .join("");

    let packagingHtml = "";
    const pkg = snapshot.packaging;
    if (pkg?.enabled && pkg.total > 0) {
      const pkgParts = [];
      if (pkg.taperQty > 0) pkgParts.push(`${pkg.taperQty} táper${pkg.taperQty === 1 ? "" : "es"}`);
      if (pkg.vasoQty > 0) pkgParts.push(`${pkg.vasoQty} vaso${pkg.vasoQty === 1 ? "" : "s"}`);
      packagingHtml = `
        <div class="cart-row">
          <div class="cart-row-info">
            <strong>Envases para llevar (automático)</strong>
            <div class="cart-item-meta">${escapeHtml(pkgParts.join(" · "))}</div>
            <div class="cart-row-sub">
              <span>${formatMoney(pkg.total, config.currencySymbol)}</span>
            </div>
          </div>
        </div>
      `;
    }

    itemsListEl.innerHTML = rowsHtml + packagingHtml;
    totalAmountEl.textContent = formatMoney(snapshot.totalAmount, config.currencySymbol);
  }

  function renderCheckoutFields(orderMeta) {
    if (!checkoutFieldsEl) {
      return;
    }
    const tableCount = Number(config.tableCount) || 8;
    const paymentMethods =
      Array.isArray(config.paymentMethods) && config.paymentMethods.length
        ? config.paymentMethods
        : ["Efectivo", "Yape", "Plin"];

    const modePills = ORDER_MODES.map(
      (mode) => `
      <button
        type="button"
        class="pill-option ${orderMeta.mode === mode.id ? "is-active" : ""}"
        data-order-mode="${mode.id}"
      >
        ${mode.label}
      </button>
    `
    ).join("");

    let modeExtraHtml = "";
    if (orderMeta.mode === "table") {
      const tableButtons = Array.from({ length: tableCount }, (_, idx) => {
        const num = idx + 1;
        return `
          <button
            type="button"
            class="pill-option ${orderMeta.tableNumber === num ? "is-active" : ""}"
            data-table-num="${num}"
          >
            Mesa ${num}
          </button>
        `;
      }).join("");

      modeExtraHtml = `
        <div class="checkout-block">
          <span class="field-label">¿En qué mesa estás?</span>
          <div class="table-grid">${tableButtons}</div>
        </div>
      `;
    } else if (orderMeta.mode === "pickup") {
      modeExtraHtml = `
        <div class="checkout-block">
          <label class="field-label" for="input-customer-name">Tu nombre (opcional)</label>
          <input
            type="text"
            id="input-customer-name"
            class="field-input"
            placeholder="Ej. Carlos"
            value="${escapeHtml(orderMeta.customerName)}"
          />
        </div>
      `;
    } else if (orderMeta.mode === "delivery") {
      modeExtraHtml = `
        <div class="checkout-block">
          <label class="field-label" for="input-customer-name">Tu nombre (opcional)</label>
          <input
            type="text"
            id="input-customer-name"
            class="field-input"
            placeholder="Ej. Carlos"
            value="${escapeHtml(orderMeta.customerName)}"
          />
          <label class="field-label" for="input-delivery-address">Dirección / Referencia *</label>
          <input
            type="text"
            id="input-delivery-address"
            class="field-input"
            placeholder="Ej. Jr. Colón 420, frente al parque"
            value="${escapeHtml(orderMeta.address)}"
          />
        </div>
      `;
    }

    const paymentPills = paymentMethods
      .map(
        (method) => `
        <button
          type="button"
          class="pill-option ${orderMeta.paymentMethod === method ? "is-active" : ""}"
          data-payment-method="${escapeHtml(method)}"
        >
          ${escapeHtml(method)}
        </button>
      `
      )
      .join("");

    checkoutFieldsEl.innerHTML = `
      <div class="checkout-section">
        <span class="field-label">Modalidad de pedido</span>
        <div class="pill-group">${modePills}</div>
        ${modeExtraHtml}
        <span class="field-label">Método de pago</span>
        <div class="pill-group">${paymentPills}</div>
        <label class="field-label" for="input-order-notes">Comentario general del pedido (opcional)</label>
        <input
          type="text"
          id="input-order-notes"
          class="field-input"
          placeholder="Ej. Traer servilletas, tocar timbre, etc."
          value="${escapeHtml(orderMeta.notes)}"
        />
      </div>
    `;
  }

  let lastCheckoutKey = "";

  function renderAll(snapshot = store.getSnapshot()) {
    updateBadgeAndBanner(snapshot);
    renderCartItems(snapshot);
    const { mode, tableNumber, paymentMethod } = snapshot.orderMeta;
    const nextKey = `${mode}|${tableNumber ?? ""}|${paymentMethod}`;
    if (nextKey !== lastCheckoutKey) {
      lastCheckoutKey = nextKey;
      renderCheckoutFields(snapshot.orderMeta);
    }
  }

  function bindEvents() {
    itemsListEl?.addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-edit-line]");
      if (editBtn) {
        onEditLine?.(editBtn.dataset.editLine);
        return;
      }
      const qtyBtn = e.target.closest("[data-line-key]");
      if (qtyBtn) {
        store.updateLineQty(qtyBtn.dataset.lineKey, Number(qtyBtn.dataset.delta));
      }
    });

    checkoutFieldsEl?.addEventListener("click", (e) => {
      const modeBtn = e.target.closest("[data-order-mode]");
      if (modeBtn) {
        store.setOrderMeta({ mode: modeBtn.dataset.orderMode });
        return;
      }
      const tableBtn = e.target.closest("[data-table-num]");
      if (tableBtn) {
        store.setOrderMeta({ tableNumber: Number(tableBtn.dataset.tableNum) });
        return;
      }
      const payBtn = e.target.closest("[data-payment-method]");
      if (payBtn) {
        store.setOrderMeta({ paymentMethod: payBtn.dataset.paymentMethod });
      }
    });

    checkoutFieldsEl?.addEventListener("input", (e) => {
      const target = e.target;
      if (target.id === "input-customer-name") {
        store.setOrderMeta({ customerName: target.value });
      } else if (target.id === "input-delivery-address") {
        store.setOrderMeta({ address: target.value });
      } else if (target.id === "input-order-notes") {
        store.setOrderMeta({ notes: target.value });
      }
    });

    sendBtnEl?.addEventListener("click", () => {
      const snapshot = store.getSnapshot();
      const validation = validateOrderForWhatsApp(snapshot);
      if (!validation.valid) {
        onToast(validation.error);
        if (validation.field === "address") {
          document.getElementById("input-delivery-address")?.focus();
        }
        return;
      }

      if (snapshot.orderMeta.mode === "table" && typeof onShowQrOrder === "function") {
        onShowQrOrder(snapshot);
        return;
      }

      const message = buildOrderMessage({
        brandName: config.brandName,
        currencySymbol: config.currencySymbol,
        items: snapshot.items,
        totalAmount: snapshot.totalAmount,
        orderMeta: snapshot.orderMeta,
        packaging: snapshot.packaging,
      });

      openWhatsApp(getPhone(), message);
    });

    clearBtnEl?.addEventListener("click", () => {
      store.clearCart();
      const notesInput = document.getElementById("input-order-notes");
      if (notesInput) {
        notesInput.value = "";
      }
      onToast("Pedido vaciado.");
    });
  }

  bindEvents();
  renderAll();

  return {
    render: renderAll,
  };
}
