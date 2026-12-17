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
  let addonSelections = {};

  function getPresetGroups(product) {
    return Array.isArray(optionPresets[product?.optionGroup])
      ? optionPresets[product.optionGroup]
      : [];
  }

  function computeExtraPrice(groups) {
    return groups.reduce((sum, group) => {
      if (group.type === "addon" && addonSelections[group.id]) {
        return sum + (Number(group.extraPrice) || 0);
      }
      return sum;
    }, 0);
  }

  function updateModalPrice(groups) {
    if (!priceEl || !activeProduct) {
      return;
    }
    const totalUnit = activeProduct.price + computeExtraPrice(groups);
    priceEl.textContent = formatMoney(totalUnit, currencySymbol);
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
        if (group.type === "addon") {
          const isSelected = Boolean(addonSelections[group.id]);
          const priceTag = formatMoney(group.extraPrice, currencySymbol);
          return `
            <div class="customize-group">
              <span class="field-label">${escapeHtml(group.label)}</span>
              <div class="pill-group">
                <button
                  type="button"
                  class="pill-option addon-chip ${isSelected ? "is-active" : ""}"
                  data-addon-id="${escapeHtml(group.id)}"
                >
                  ${isSelected ? "✓ " : "+ "}${escapeHtml(group.choiceLabel)} (+${escapeHtml(priceTag)})
                </button>
              </div>
            </div>
          `;
        }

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
    addonSelections = {};
    groups.forEach((group) => {
      if (group.type === "addon") {
        const prefix = String(group.choiceLabel || "").trim().toLowerCase();
        const hasAddon = currentOptions.some((opt) => {
          const baseLabel = String(opt || "").split(" (")[0].trim().toLowerCase();
          return baseLabel === prefix;
        });
        addonSelections[group.id] = lineKey ? hasAddon : Boolean(group.defaultSelected);
      } else {
        const matched = group.choices.find((choice) => currentOptions.includes(choice));
        selections[group.id] = matched || group.default;
      }
    });

    if (titleEl) {
      titleEl.textContent = product.name;
    }
    updateModalPrice(groups);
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
    const selected = [];
    groups.forEach((group) => {
      if (group.type === "addon") {
        if (addonSelections[group.id]) {
          selected.push(`${group.choiceLabel} (+${formatMoney(group.extraPrice, currencySymbol)})`);
        }
      } else {
        const choice = selections[group.id];
        if (choice && choice !== group.default) {
          selected.push(choice);
        }
      }
    });
    return selected;
  }

  groupsEl?.addEventListener("click", (e) => {
    const addonBtn = e.target.closest("[data-addon-id]");
    if (addonBtn && activeProduct) {
      const id = addonBtn.dataset.addonId;
      addonSelections[id] = !addonSelections[id];
      const groups = getPresetGroups(activeProduct);
      renderGroups(groups);
      updateModalPrice(groups);
      return;
    }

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
    const extraPrice = computeExtraPrice(groups);
    const note = String(noteInputEl?.value || "").trim();

    if (editingLineKey) {
      store.updateLineCustomization(editingLineKey, { options, note, extraPrice });
      onToast(`Actualizado: ${activeProduct.name}`);
    } else {
      store.addItem(activeProduct.id, { options, note, extraPrice });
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
