/**
 * Generación de código QR compacto (MRD1|...) para pedidos en mesa sin internet.
 */
import qrcode from "../vendor/qrcode-gen.js";
import { escapeHtml, formatMoney } from "../utils/formatters.js";

function toAsciiJson(value) {
  return JSON.stringify(value).replace(/[\u007f-\uffff]/g, (ch) => {
    const code = ch.charCodeAt(0).toString(16).padStart(4, "0");
    return `\\u${code}`;
  });
}

function makeShortId() {
  const rand = Math.floor(Math.random() * 1679616).toString(36);
  const time = (Date.now() % 1296).toString(36);
  return (time + rand).slice(0, 5).padStart(5, "0");
}

export function encodeQrOrderPayload(snapshot) {
  const items = Array.isArray(snapshot?.items) ? snapshot.items : [];
  const meta = snapshot?.orderMeta || {};
  const payload = {
    v: 1,
    r: makeShortId(),
    m: Number(meta.tableNumber) || 0,
    n: String(meta.notes || "").trim().slice(0, 120),
    i: items.map((entry) => [
      entry.id,
      Math.max(1, Number(entry.qty) || 1),
      Array.isArray(entry.options) ? entry.options : [],
      String(entry.note || "").trim().slice(0, 80),
    ]),
  };
  return `MRD1|${toAsciiJson(payload)}`;
}

function buildQrSvg(text) {
  for (const level of ["M", "L"]) {
    try {
      const qr = qrcode(0, level);
      qr.addData(text, "Byte");
      qr.make();
      return qr.createSvgTag({ cellSize: 6, margin: 4, scalable: true });
    } catch {
      if (level === "L") throw new Error("QR capacity exceeded");
    }
  }
}

export function createQrOrderModal({ currencySymbol = "S/", onEditOrder, onDone }) {
  const modalEl = document.getElementById("modal-order-qr");
  const tableBadgeEl = document.getElementById("qr-modal-table");
  const svgBoxEl = document.getElementById("qr-svg-container");
  const summaryEl = document.getElementById("qr-order-summary");
  const totalEl = document.getElementById("qr-order-total");
  const editBtnEl = document.getElementById("btn-qr-edit");
  const doneBtnEl = document.getElementById("btn-qr-done");

  function open(snapshot) {
    if (!modalEl || !snapshot) {
      return;
    }
    const tableNum = Number(snapshot.orderMeta?.tableNumber) || 0;
    if (tableBadgeEl) {
      tableBadgeEl.textContent = tableNum ? `MESA ${tableNum}` : "EN MESA";
    }

    if (svgBoxEl) {
      try {
        const payload = encodeQrOrderPayload(snapshot);
        svgBoxEl.innerHTML = buildQrSvg(payload);
      } catch {
        svgBoxEl.innerHTML =
          '<p class="qr-error-msg">Pedido muy extenso para código QR. Reduce las notas o divide el pedido.</p>';
      }
    }

    if (summaryEl) {
      const items = Array.isArray(snapshot.items) ? snapshot.items : [];
      summaryEl.innerHTML = items
        .map((entry) => {
          const extras = [
            ...(Array.isArray(entry.options) ? entry.options : []),
            entry.note ? `Nota: ${entry.note}` : "",
          ]
            .filter(Boolean)
            .map((part) => escapeHtml(part))
            .join(" · ");

          return `
            <div class="qr-summary-row">
              <div>
                <strong>${entry.qty}x ${escapeHtml(entry.name)}</strong>
                ${extras ? `<div class="qr-summary-meta">${extras}</div>` : ""}
              </div>
              <span>${formatMoney(entry.subtotal, currencySymbol)}</span>
            </div>
          `;
        })
        .join("");
    }

    if (totalEl) {
      totalEl.textContent = formatMoney(snapshot.totalAmount || 0, currencySymbol);
    }

    modalEl.hidden = false;
  }

  function close() {
    if (modalEl) {
      modalEl.hidden = true;
    }
  }

  editBtnEl?.addEventListener("click", () => {
    close();
    onEditOrder?.();
  });

  doneBtnEl?.addEventListener("click", () => {
    close();
    onDone?.();
  });

  return { open, close };
}
