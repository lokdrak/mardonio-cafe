/**
 * Orquestador principal — Mardonio Chicharronería Café (Carta Digital).
 */
import {
  FEATURES,
  HERO_PROMO,
  MENU_CATEGORIES,
  MENU_ITEMS,
  OPTION_PRESETS,
  SOCIAL_LINKS,
  STORE_CONFIG,
} from "./data/store-data.js";
import { createCartStore } from "./state/cart-store.js";
import { openWhatsApp } from "./services/whatsapp-service.js";
import {
  renderBestsellers,
  renderCategories,
  renderHero,
  renderMenuList,
  renderStoreInfo,
} from "./modules/catalog-renderer.js";
import { createCartUI } from "./modules/cart-ui.js";
import { createCustomizeModal } from "./modules/customize-modal.js";
import { createQrOrderModal } from "./modules/qr-order-modal.js";
import { initUpdateChecker } from "./services/update-checker.js";
import { getTableFromUrl, normalizeWaPhone } from "./utils/formatters.js";

const WA_DEMO_STORAGE_KEY = "mardonio_wa_phone_v1";
const THEME_STORAGE_KEY = "mardonio_theme_v1";

const appState = {
  activeView: "carta",
  activeCategory: "todos",
  searchQuery: "",
  whatsappPhone: resolveWhatsAppPhone(),
};

function resolveWhatsAppPhone() {
  if (!FEATURES.allowDemoConfig) {
    return STORE_CONFIG.whatsappPhone;
  }
  try {
    return localStorage.getItem(WA_DEMO_STORAGE_KEY) || STORE_CONFIG.whatsappPhone;
  } catch {
    return STORE_CONFIG.whatsappPhone;
  }
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) {
    return;
  }
  const toast = document.createElement("div");
  toast.className = "toast-msg";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2400);
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.hidden = false;
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.hidden = true;
  }
}

function switchView(viewName) {
  if (!FEATURES.fidelizaEnabled && viewName === "tarjeta") {
    return;
  }
  appState.activeView = viewName;
  const cartaView = document.getElementById("view-carta");
  const tarjetaView = document.getElementById("view-tarjeta");
  const fab = document.getElementById("fab-fideliza");

  const isCarta = viewName === "carta";
  if (cartaView) {
    cartaView.hidden = !isCarta;
    cartaView.classList.toggle("is-active", isCarta);
  }
  if (tarjetaView) {
    tarjetaView.hidden = isCarta;
    tarjetaView.classList.toggle("is-active", !isCarta);
  }
  if (fab) {
    fab.hidden = !FEATURES.fidelizaEnabled || !isCarta;
  }

  document.querySelectorAll(".nav-tab[data-view]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.view === viewName);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function applyFeatureFlags() {
  const bottomNav = document.getElementById("bottom-nav");
  const tarjetaTab = document.querySelector('.nav-tab[data-view="tarjeta"]');
  const tarjetaView = document.getElementById("view-tarjeta");
  const fab = document.getElementById("fab-fideliza");
  const configBtn = document.getElementById("btn-open-config");

  if (!FEATURES.fidelizaEnabled) {
    if (tarjetaTab) {
      tarjetaTab.hidden = true;
    }
    if (tarjetaView) {
      tarjetaView.hidden = true;
    }
    if (fab) {
      fab.hidden = true;
    }
  } else {
    if (tarjetaTab) {
      tarjetaTab.hidden = false;
    }
    if (fab) {
      fab.hidden = false;
    }
  }

  if (configBtn) {
    configBtn.hidden = !FEATURES.allowDemoConfig;
  }

  const reviewsCard = document.getElementById("reviews-card");
  if (reviewsCard) {
    reviewsCard.hidden = !FEATURES.googleReviewsEnabled;
  }
}

async function initOptionalSheetsSync({ onUpdated }) {
  if (!FEATURES.googleSheetsSyncEnabled || !STORE_CONFIG.googleSheetsCsvUrl) {
    return;
  }
  const { syncMenuFromGoogleSheets } = await import("./services/sheets-sync.js");
  const result = await syncMenuFromGoogleSheets({
    csvUrl: STORE_CONFIG.googleSheetsCsvUrl,
    menuItems: MENU_ITEMS,
  });
  if (result.updatedCount > 0) {
    onUpdated();
  }
}

async function initOptionalFideliza() {
  if (!FEATURES.fidelizaEnabled) {
    return;
  }
  const { createFidelizaController } = await import("./modules/fideliza-card.js");
  const fideliza = createFidelizaController({
    goal: STORE_CONFIG.loyaltyGoal,
    rewardText: STORE_CONFIG.rewardText,
    onToast: showToast,
    onModalOpen: openModal,
    onModalClose: closeModal,
  });
  fideliza.init();
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";

  const moonIcon = document.getElementById("theme-icon-moon");
  const sunIcon = document.getElementById("theme-icon-sun");
  if (moonIcon) {
    moonIcon.hidden = isDark;
  }
  if (sunIcon) {
    sunIcon.hidden = !isDark;
  }

  const toggleBtn = document.getElementById("btn-toggle-theme");
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    toggleBtn.setAttribute(
      "aria-label",
      isDark ? "Activar modo claro" : "Activar modo oscuro"
    );
  }

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", isDark ? "#0f1e16" : "#faf6f0");
  }
}

function initThemeToggle() {
  let savedTheme = "light";
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "dark" || stored === "light") {
      savedTheme = stored;
    }
  } catch {
    // Ignorar si storage no está disponible
  }

  applyTheme(savedTheme);

  document.getElementById("btn-toggle-theme")?.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignorar si storage no está disponible
    }
  });
}

function initApp() {
  initUpdateChecker();
  initThemeToggle();
  const initialTable = getTableFromUrl(STORE_CONFIG.tableCount);
  const store = createCartStore({
    menuItems: MENU_ITEMS,
    defaultPayment: STORE_CONFIG.paymentMethods[0] || "Efectivo",
    initialTable,
  });

  const categoriesContainer = document.getElementById("category-chips");
  const bestsellersSection = document.getElementById("bestsellers-section");
  const bestsellersContainer = document.getElementById("bestsellers-list");
  const menuContainer = document.getElementById("menu-list");

  function renderCatalog() {
    const getItemQty = (id) => store.getItemQty(id);
    const { currencySymbol } = STORE_CONFIG;
    renderBestsellers(bestsellersContainer, bestsellersSection, {
      menuItems: MENU_ITEMS, searchQuery: appState.searchQuery, getItemQty, currencySymbol,
    });
    renderCategories(categoriesContainer, MENU_CATEGORIES, appState.activeCategory);
    renderMenuList(menuContainer, {
      menuItems: MENU_ITEMS, activeCategory: appState.activeCategory, searchQuery: appState.searchQuery, getItemQty, currencySymbol,
    });
  }

  function syncTopbarCartCount(count) {
    const safeCount = Number(count) || 0;
    const topbarCount = document.getElementById("topbar-cart-count");
    if (topbarCount) {
      topbarCount.textContent = String(safeCount);
    }
  }

  applyFeatureFlags();
  renderStoreInfo(STORE_CONFIG, SOCIAL_LINKS);
  renderHero(HERO_PROMO, MENU_ITEMS, STORE_CONFIG.currencySymbol);
  renderCatalog();

  const customizeModal = createCustomizeModal({
    menuItems: MENU_ITEMS,
    optionPresets: OPTION_PRESETS,
    store,
    currencySymbol: STORE_CONFIG.currencySymbol,
    onToast: showToast,
  });

  const qrOrderModal = createQrOrderModal({
    currencySymbol: STORE_CONFIG.currencySymbol,
    onEditOrder: () => openModal("modal-cart"),
    onDone: () => showToast("¡Pedido listo para el mozo!"),
  });

  const cartUI = createCartUI({
    store,
    config: STORE_CONFIG,
    onToast: showToast,
    getPhone: () => appState.whatsappPhone,
    onEditLine: (lineKey) => customizeModal.openForEdit(lineKey),
    onShowQrOrder: (snapshot) => {
      closeModal("modal-cart");
      qrOrderModal.open(snapshot);
    },
  });

  let lastCartSig = store
    .getSnapshot()
    .items.map((it) => `${it.id}:${it.qty}`)
    .join("|");

  store.subscribe((snapshot) => {
    const nextCartSig = snapshot.items.map((it) => `${it.id}:${it.qty}`).join("|");
    if (nextCartSig !== lastCartSig) {
      lastCartSig = nextCartSig;
      renderCatalog();
    }
    cartUI.render(snapshot);
    syncTopbarCartCount(snapshot.totalQty);
  });

  syncTopbarCartCount(store.getSnapshot().totalQty);

  const searchInputEl = document.getElementById("input-menu-search");
  const clearSearchBtnEl = document.getElementById("btn-clear-search");

  searchInputEl?.addEventListener("input", (e) => {
    appState.searchQuery = e.target.value || "";
    if (clearSearchBtnEl) {
      clearSearchBtnEl.hidden = !appState.searchQuery.trim();
    }
    renderCatalog();
  });

  clearSearchBtnEl?.addEventListener("click", () => {
    appState.searchQuery = "";
    if (searchInputEl) {
      searchInputEl.value = "";
      searchInputEl.focus();
    }
    clearSearchBtnEl.hidden = true;
    renderCatalog();
  });

  categoriesContainer?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) {
      return;
    }
    appState.activeCategory = btn.dataset.cat;
    renderCatalog();
    categoriesContainer
      .querySelector(".category-tile.is-active")
      ?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  });

  function handleCatalogClick(e) {
    const addBtn = e.target.closest("[data-add-id]");
    if (addBtn) {
      const added = store.addItem(addBtn.dataset.addId);
      if (added) {
        showToast(`Agregado: ${added.name}`);
      }
      return;
    }
    const decBtn = e.target.closest("[data-dec-item]");
    if (decBtn) {
      store.decrementItem(decBtn.dataset.decItem);
      return;
    }
    if (e.target.closest(".menu-inline-qty")) {
      return;
    }
    const card = e.target.closest("[data-card-item]");
    if (card) {
      customizeModal.openForNew(card.dataset.cardItem);
    }
  }

  function handleCatalogKeydown(e) {
    if ((e.key !== "Enter" && e.key !== " ") || e.target.closest("button")) {
      return;
    }
    const card = e.target.closest("[data-card-item]");
    if (card) {
      e.preventDefault();
      customizeModal.openForNew(card.dataset.cardItem);
    }
  }

  bestsellersContainer?.addEventListener("click", handleCatalogClick);
  bestsellersContainer?.addEventListener("keydown", handleCatalogKeydown);
  menuContainer?.addEventListener("click", handleCatalogClick);
  menuContainer?.addEventListener("keydown", handleCatalogKeydown);

  document.getElementById("social-links")?.addEventListener("click", (e) => {
    const pendingBtn = e.target.closest("[data-social-pending]");
    if (pendingBtn) {
      showToast(`${pendingBtn.dataset.socialPending}: enlace próximamente.`);
    }
  });

  document.getElementById("btn-hero-add")?.addEventListener("click", () => {
    const added = store.addItem(HERO_PROMO.itemId);
    if (added) {
      showToast(`Agregado: ${added.name}`);
    } else {
      showToast("Este producto está agotado por el momento.");
    }
  });

  document.getElementById("btn-hero-whatsapp")?.addEventListener("click", () => {
    if (store.getTotalQty() === 0) {
      store.addItem(HERO_PROMO.itemId);
    }
    cartUI.render(store.getSnapshot());
    openModal("modal-cart");
  });

  document.getElementById("btn-direct-wa")?.addEventListener("click", () => {
    openWhatsApp(
      appState.whatsappPhone,
      `Hola ${STORE_CONFIG.brandName}, deseo consultar sobre su carta de hoy.`
    );
  });

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.openModal));
  });

  document.getElementById("fab-fideliza")?.addEventListener("click", () => {
    switchView("tarjeta");
  });

  document.querySelectorAll(".nav-tab[data-view]").forEach((tab) => {
    tab.addEventListener("click", () => switchView(tab.dataset.view));
  });

  function openCartModal() {
    cartUI.render(store.getSnapshot());
    openModal("modal-cart");
  }

  document.getElementById("btn-nav-cart")?.addEventListener("click", openCartModal);
  document.getElementById("btn-topbar-cart")?.addEventListener("click", openCartModal);

  document.getElementById("btn-nav-location")?.addEventListener("click", () => {
    if (appState.activeView !== "carta") {
      switchView("carta");
    }
    document.getElementById("location-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  const desktopNavButtons = document.querySelectorAll("[data-desktop-nav]");
  desktopNavButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      desktopNavButtons.forEach((item) => item.classList.toggle("is-active", item === btn));
      if (btn.dataset.desktopNav === "local") {
        if (appState.activeView !== "carta") {
          switchView("carta");
        }
        document.getElementById("location-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        switchView("carta");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });

  if (FEATURES.allowDemoConfig) {
    document.getElementById("btn-open-config")?.addEventListener("click", () => {
      const input = document.getElementById("input-wa-phone");
      if (input) {
        input.value = appState.whatsappPhone;
      }
      openModal("modal-config");
    });

    document.getElementById("btn-save-config")?.addEventListener("click", () => {
      const input = document.getElementById("input-wa-phone");
      appState.whatsappPhone = normalizeWaPhone(input?.value, STORE_CONFIG.whatsappPhone);
      try {
        localStorage.setItem(WA_DEMO_STORAGE_KEY, appState.whatsappPhone);
      } catch {
        // Ignorar si storage no está disponible
      }
      closeModal("modal-config");
      showToast(`WhatsApp actualizado: +${appState.whatsappPhone}`);
    });
  }

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        backdrop.hidden = true;
      }
    });
  });

  initOptionalFideliza();
  initOptionalSheetsSync({
    onUpdated: () => {
      renderHero(HERO_PROMO, MENU_ITEMS, STORE_CONFIG.currencySymbol);
      renderCatalog();
      cartUI.render(store.getSnapshot());
    },
  });
}

initApp();
