/**
 * Modal de personalización rápida por plato (salsa aparte, camote aparte, azúcar, hielo) + nota libre.
 */
import { escapeHtml, formatMoney } from "../utils/formatters.js";

export function createCustomizeModal({
  menuItems,
  optionPresets = {},
  store,
  currencySymbol = "S/",
  onToast,
}) {
  const modalEl = document.getElementById("modal-customize");
  const titleEl = document.getElementById("customize-item-title");
  const priceEl = document.getElementById("customize-item-price");
  const groupsEl = document.getElementById("customize-groups");
  const noteInputEl = document.getElementById("input-item-note");
  const confirmBtnEl = document.getElementById("btn-confirm-customize");

  const catalogById = new Map(menuItems.map((item) => [item.id, item]));

  let activeProduct = null;
  let editingLineKey = null;
  let selections = {};

  function getPresetGroups(product) {
    return Array.isArray(optionPresets[product?.optionGroup])
      ? optionPresets[product.optionGroup]
      : [];
  }

  function renderGroups(groups) {
    if (!groupsEl) {
      return;
    }
    if (groups.length === 0) {
      groupsEl.innerHTML = "";
      return;
    }

    groupsEl.innerHTML = groups
      .map((group) => {
        const currentVal = selections[group.id] || group.default;
        const pills = group.choices
          .map(
            (choice) => `
            <button
              type="button"
              class="pill-option ${choice === currentVal ? "is-active" : ""}"
              data-opt-group="${escapeHtml(group.id)}"
              data-opt-choice="${escapeHtml(choice)}"
            >
              ${escapeHtml(choice)}
            </button>
          `
          )
          .join("");

        return `
          <div class="customize-group">
            <span class="field-label">${escapeHtml(group.label)}</span>
            <div class="pill-group">${pills}</div>
          </div>
        `;
      })
      .join("");
  }

  function openModalForProduct(product, { lineKey = null, currentOptions = [], note = "" } = {}) {
    if (!modalEl || !product) {
      return;
    }
    activeProduct = product;
    editingLineKey = lineKey;

    const groups = getPresetGroups(product);
    selections = {};
    groups.forEach((group) => {
      const matched = group.choices.find((choice) => currentOptions.includes(choice));
      selections[group.id] = matched || group.default;
    });

    if (titleEl) {
      titleEl.textContent = product.name;
    }
    if (priceEl) {
      priceEl.textContent = formatMoney(product.price, currencySymbol);
    }
    if (noteInputEl) {
      noteInputEl.value = note || "";
    }
    if (confirmBtnEl) {
      confirmBtnEl.textContent = lineKey ? "Guardar cambios" : "Agregar al pedido";
    }

    renderGroups(groups);
    modalEl.hidden = false;
  }

  function openForNew(itemId) {
    const product = catalogById.get(itemId);
    if (!product || product.available === false) {
      onToast("Este producto está agotado por el momento.");
      return;
    }
    openModalForProduct(product);
  }

  function openForEdit(lineKey) {
    const line = store.getLineByKey(lineKey);
    if (!line) {
      return;
    }
    openModalForProduct(line, {
      lineKey: line.lineKey,
      currentOptions: line.options,
      note: line.note,
    });
  }

  function buildSelectedOptions(groups) {
    return groups
      .map((group) => selections[group.id])
      .filter((choice, idx) => choice && choice !== groups[idx].default);
  }

  groupsEl?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-opt-group]");
    if (!btn || !activeProduct) {
      return;
    }
    selections[btn.dataset.optGroup] = btn.dataset.optChoice;
    renderGroups(getPresetGroups(activeProduct));
  });

  confirmBtnEl?.addEventListener("click", () => {
    if (!activeProduct) {
      return;
    }
    const groups = getPresetGroups(activeProduct);
    const options = buildSelectedOptions(groups);
    const note = String(noteInputEl?.value || "").trim();

    if (editingLineKey) {
      store.updateLineCustomization(editingLineKey, { options, note });
      onToast(`Actualizado: ${activeProduct.name}`);
    } else {
      store.addItem(activeProduct.id, { options, note });
      onToast(`Agregado: ${activeProduct.name}`);
    }

    modalEl.hidden = true;
    activeProduct = null;
    editingLineKey = null;
  });

  return {
    openForNew,
    openForEdit,
  };
}
