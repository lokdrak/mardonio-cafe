/**
 * Renderizado dinámico de información del negocio, redes (SVG), hero, categorías y productos.
 */
import { escapeHtml, formatMoney } from "../utils/formatters.js";

const SOCIAL_ICONS = {
  instagram: `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  `,
  tiktok: `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
    </svg>
  `,
  facebook: `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>
  `,
};

export function renderStoreInfo(config, socialLinks = []) {
  document.title = `${config.brandName} | Carta Digital`;

  const topbarLogo = document.getElementById("topbar-logo");
  if (topbarLogo && config.logo) {
    topbarLogo.src = config.logo;
  }

  const topbarTitle = document.getElementById("topbar-title");
  if (topbarTitle) {
    topbarTitle.textContent = config.shortName || config.brandName;
  }

  const topbarTagline = document.getElementById("topbar-tagline");
  if (topbarTagline) {
    topbarTagline.textContent = config.tagline || config.address;
  }

  const locationTitle = document.getElementById("location-title");
  if (locationTitle && config.locationTitle) {
    locationTitle.textContent = config.locationTitle;
  }

  const locationAddress = document.getElementById("location-address");
  if (locationAddress) {
    locationAddress.textContent = config.address;
  }

  const locationRef = document.getElementById("location-reference");
  if (locationRef) {
    locationRef.textContent = config.reference || "";
    locationRef.hidden = !config.reference;
  }

  const locationHours = document.getElementById("location-hours");
  if (locationHours) {
    locationHours.textContent = config.hours;
  }

  const mapsLink = document.getElementById("btn-open-maps");
  if (mapsLink) {
    mapsLink.href = config.directionsUrl || config.mapsUrl;
  }

  const mapEmbedWrap = document.getElementById("map-embed-wrap");
  const mapEmbedFrame = document.getElementById("location-map-embed");
  if (mapEmbedWrap && mapEmbedFrame) {
    if (config.mapEmbedUrl) {
      mapEmbedWrap.hidden = false;
      mapEmbedFrame.src = config.mapEmbedUrl;
    } else {
      mapEmbedWrap.hidden = true;
    }
  }

  const reviewBtn = document.getElementById("btn-google-review");
  if (reviewBtn) {
    reviewBtn.href = config.googleReviewUrl || config.mapsUrl;
  }

  const socialContainer = document.getElementById("social-links");
  if (socialContainer) {
    socialContainer.innerHTML = socialLinks
      .map((item) => {
        const iconSvg = SOCIAL_ICONS[item.id] || "";
        const label = escapeHtml(item.label);
        const url = String(item.url || "").trim();

        if (url) {
          return `
            <a
              href="${escapeHtml(url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="social-card-btn"
              aria-label="${label}"
            >
              <span class="social-card-icon">${iconSvg}</span>
              <span>${label}</span>
            </a>
          `;
        }

        return `
          <button
            type="button"
            class="social-card-btn"
            data-social-pending="${label}"
            aria-label="${label}"
          >
            <span class="social-card-icon">${iconSvg}</span>
            <span>${label}</span>
          </button>
        `;
      })
      .join("");
  }
}

export function renderHero(heroPromo, menuItems, currencySymbol = "S/") {
  const linkedItem = menuItems.find((item) => item.id === heroPromo.itemId);
  const price = linkedItem ? linkedItem.price : 20;

  const img = document.getElementById("hero-img");
  if (img && heroPromo.image) {
    img.src = heroPromo.image;
    img.alt = heroPromo.imageAlt || heroPromo.title;
  }

  const ribbon = document.getElementById("hero-ribbon");
  if (ribbon) {
    ribbon.textContent = heroPromo.ribbon;
  }

  const priceLabel = document.getElementById("hero-price-label");
  if (priceLabel) {
    priceLabel.textContent = heroPromo.priceLabel;
  }

  const priceVal = document.getElementById("hero-price-val");
  if (priceVal) {
    priceVal.textContent = `${currencySymbol} ${Number.isInteger(price) ? price : price.toFixed(2)}`;
  }

  const kicker = document.getElementById("hero-kicker");
  if (kicker) {
    kicker.textContent = heroPromo.kicker;
  }

  const title = document.getElementById("hero-title");
  if (title) {
    title.textContent = heroPromo.title;
  }

  const desc = document.getElementById("hero-desc");
  if (desc) {
    desc.textContent = heroPromo.description;
  }
}

const CATEGORY_ICONS = {
  todos: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg>`,
  promos: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`,
  sanguches: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11h16a2 2 0 0 0-2-6H6a2 2 0 0 0-2 6z"></path><path d="M3 15h18"></path><path d="M5 15v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2"></path></svg>`,
  kilos: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 10h12l1.5 10h-15L6 10z"></path><path d="M9 10V7a3 3 0 0 1 6 0v3"></path></svg>`,
  cafes: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>`,
  jugos: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 8h10l-1.2 12H8.2L7 8z"></path><path d="M5 8h14"></path><path d="M12 8V3l4-1"></path></svg>`,
  adicionales: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>`,
};

function normalizeSearchText(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function renderCategories(container, categories, activeCategory) {
  if (!container) {
    return;
  }
  container.innerHTML = categories
    .map((cat) => {
      const iconSvg = CATEGORY_ICONS[cat.id] || CATEGORY_ICONS.todos;
      return `
      <button
        type="button"
        class="category-chip ${cat.id === activeCategory ? "is-active" : ""}"
        data-cat="${escapeHtml(cat.id)}"
      >
        <span class="cat-chip-icon">${iconSvg}</span>
        <span>${escapeHtml(cat.label)}</span>
      </button>
    `;
    })
    .join("");
}

export function renderMenuList(
  container,
  { menuItems, activeCategory, searchQuery = "", getItemQty, currencySymbol = "S/" }
) {
  if (!container) {
    return;
  }
  const normalizedQuery = normalizeSearchText(searchQuery).trim();
  const byCategory =
    activeCategory === "todos"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  const filtered = normalizedQuery
    ? byCategory.filter((item) => {
        const haystack = normalizeSearchText(`${item.name} ${item.description}`);
        return haystack.includes(normalizedQuery);
      })
    : byCategory;

  if (filtered.length === 0) {
    container.innerHTML = `<p class="config-hint">No encontramos productos que coincidan con tu búsqueda.</p>`;
    return;
  }

  container.innerHTML = filtered
    .map((item) => {
      const isAvailable = item.available !== false;
      const qty = isAvailable ? getItemQty(item.id) : 0;
      const itemIdAttr = escapeHtml(item.id);
      const itemName = escapeHtml(item.name);

      const thumbHtml = item.image
        ? `<img src="${escapeHtml(item.image)}" alt="${itemName}" class="menu-item-thumb" loading="lazy" />`
        : "";

      let actionHtml = "";
      if (!isAvailable) {
        actionHtml = `<span class="menu-tag menu-tag-soldout">Agotado</span>`;
      } else if (qty > 0) {
        actionHtml = `
          <div class="menu-inline-qty" aria-label="Cantidad de ${itemName}">
            <button type="button" class="qty-btn" data-dec-item="${itemIdAttr}" aria-label="Quitar uno">-</button>
            <span class="inline-qty-val">${qty}</span>
            <button type="button" class="qty-btn" data-add-id="${itemIdAttr}" aria-label="Agregar uno">+</button>
          </div>
        `;
      } else {
        actionHtml = `
          <button
            type="button"
            class="btn-add-item"
            data-add-id="${itemIdAttr}"
            aria-label="Agregar ${itemName}"
          >+</button>
        `;
      }

      const customizeBtnHtml = isAvailable
        ? `<button type="button" class="btn-customize-item" data-customize-id="${itemIdAttr}">Personalizar</button>`
        : "";

      return `
        <article class="menu-item-card ${item.featured ? "is-featured" : ""} ${!isAvailable ? "is-unavailable" : ""}">
          ${thumbHtml}
          <div class="menu-item-info">
            <div class="menu-item-top">
              <h3 class="menu-item-name">${itemName}</h3>
              ${item.tag && isAvailable ? `<span class="menu-tag">${escapeHtml(item.tag)}</span>` : ""}
            </div>
            <p class="menu-item-desc">${escapeHtml(item.description)}</p>
            <div class="menu-item-footer">
              <span class="menu-item-price">${formatMoney(item.price, currencySymbol)}</span>
              ${customizeBtnHtml}
            </div>
          </div>
          ${actionHtml}
        </article>
      `;
    })
    .join("");
}
