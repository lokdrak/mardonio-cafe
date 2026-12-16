/**
 * Renderizado dinámico de información del negocio, redes (SVG), hero, categorías y productos.
 */
import { escapeHtml, formatMoney } from "../utils/formatters.js";
import { BESTSELLER_ICON, CATEGORY_ICONS, SOCIAL_ICONS } from "./catalog-icons.js";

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

function normalizeSearchText(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function buildItemActionHtml(itemIdAttr, itemName, qty) {
  if (qty > 0) {
    return `
      <div class="menu-inline-qty" aria-label="Cantidad de ${itemName}">
        <button type="button" class="qty-btn" data-dec-item="${itemIdAttr}" aria-label="Quitar uno">-</button>
        <span class="inline-qty-val">${qty}</span>
        <button type="button" class="qty-btn" data-add-id="${itemIdAttr}" aria-label="Agregar uno">+</button>
      </div>
    `;
  }
  return `
    <button
      type="button"
      class="btn-add-item"
      data-add-id="${itemIdAttr}"
      aria-label="Agregar ${itemName}"
    >+</button>
  `;
}

export function renderCategories(container, categories, activeCategory) {
  if (!container) {
    return;
  }
  container.innerHTML = categories
    .map((cat) => {
      const iconSvg = CATEGORY_ICONS[cat.id] || CATEGORY_ICONS.todos;
      const isActive = cat.id === activeCategory;
      const fullLabel = escapeHtml(cat.label);
      const displayLabel = escapeHtml(cat.shortLabel || cat.label);
      const accentAttr = cat.accent ? `data-accent="${escapeHtml(cat.accent)}"` : "";
      return `
      <button
        type="button"
        class="category-tile ${isActive ? "is-active" : ""}"
        data-cat="${escapeHtml(cat.id)}"
        ${accentAttr}
        aria-pressed="${isActive}"
        aria-label="${fullLabel}"
      >
        <span class="category-tile-icon" aria-hidden="true">${iconSvg}</span>
        <span class="category-tile-label">${displayLabel}</span>
      </button>
    `;
    })
    .join("");
}

export function renderBestsellers(
  container,
  sectionEl,
  { menuItems, searchQuery = "", getItemQty, currencySymbol = "S/" }
) {
  if (!container || !sectionEl) {
    return;
  }
  const hasSearch = Boolean(normalizeSearchText(searchQuery).trim());
  const bestsellers = hasSearch
    ? []
    : menuItems.filter((item) => item.bestseller && item.available !== false);

  if (bestsellers.length === 0) {
    sectionEl.hidden = true;
    container.innerHTML = "";
    return;
  }

  sectionEl.hidden = false;
  container.innerHTML = bestsellers
    .map((item) => {
      const itemIdAttr = escapeHtml(item.id);
      const itemName = escapeHtml(item.name);
      const qty = getItemQty(item.id);
      const badgeLabel = escapeHtml(item.bestsellerLabel || "Más pedido");

      return `
        <article class="bestseller-card" data-card-item="${itemIdAttr}" role="button" tabindex="0">
          <div class="bestseller-card-top">
            <span class="bestseller-badge">${BESTSELLER_ICON}<span>${badgeLabel}</span></span>
          </div>
          <h3 class="bestseller-name">${itemName}</h3>
          <p class="bestseller-desc">${escapeHtml(item.description)}</p>
          <div class="bestseller-footer">
            <span class="bestseller-price">${formatMoney(item.price, currencySymbol)}</span>
            ${buildItemActionHtml(itemIdAttr, itemName, qty)}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderMenuCard(item, { getItemQty, currencySymbol }) {
  const isAvailable = item.available !== false;
  const qty = isAvailable ? getItemQty(item.id) : 0;
  const itemIdAttr = escapeHtml(item.id);
  const itemName = escapeHtml(item.name);

  const thumbHtml = item.image
    ? `<img src="${escapeHtml(item.image)}" alt="${itemName}" class="menu-item-thumb" loading="lazy" />`
    : "";

  const actionHtml = !isAvailable
    ? `<span class="menu-tag menu-tag-soldout">Agotado</span>`
    : buildItemActionHtml(itemIdAttr, itemName, qty);

  let badgeHtml = "";
  if (isAvailable) {
    if (item.tag) {
      let tagClass = "menu-tag";
      if (item.tag === "Especialidad") {
        tagClass += " menu-tag-specialty";
      } else if (item.tag === "Clásico") {
        tagClass += " menu-tag-classic";
      }
      badgeHtml = `<span class="${tagClass}">${escapeHtml(item.tag)}</span>`;
    } else if (item.bestseller) {
      badgeHtml = `<span class="menu-tag menu-tag-bestseller">★ Más pedido</span>`;
    }
  }

  const cardInteractiveAttrs = isAvailable
    ? `data-card-item="${itemIdAttr}" role="button" tabindex="0"`
    : "";

  return `
    <article class="menu-item-card ${item.featured ? "is-featured" : ""} ${!isAvailable ? "is-unavailable" : ""}" ${cardInteractiveAttrs}>
      ${thumbHtml}
      <div class="menu-item-info">
        <div class="menu-item-top">
          <h3 class="menu-item-name">${itemName}</h3>
          ${badgeHtml}
        </div>
        <p class="menu-item-desc">${escapeHtml(item.description)}</p>
        <div class="menu-item-footer">
          <span class="menu-item-price">${formatMoney(item.price, currencySymbol)}</span>
        </div>
      </div>
      ${actionHtml}
    </article>
  `;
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
    container.classList?.remove("is-grouped");
    container.innerHTML = `<p class="config-hint">No encontramos productos que coincidan con tu búsqueda.</p>`;
    return;
  }

  const hasSubGroups =
    activeCategory !== "todos" &&
    !normalizedQuery &&
    filtered.some((item) => Boolean(item.subGroup));

  if (!hasSubGroups) {
    container.classList?.remove("is-grouped");
    container.innerHTML = filtered
      .map((item) => renderMenuCard(item, { getItemQty, currencySymbol }))
      .join("");
    return;
  }

  const grouped = new Map();
  filtered.forEach((item) => {
    const key = item.subGroup || "Otros";
    if (!grouped.has(key)) {
      grouped.set(key, []);
    }
    grouped.get(key).push(item);
  });

  container.classList?.add("is-grouped");
  container.innerHTML = Array.from(grouped.entries())
    .map(([groupName, groupItems]) => {
      const cardsHtml = groupItems
        .map((item) => renderMenuCard(item, { getItemQty, currencySymbol }))
        .join("");
      return `
        <div class="menu-subgroup">
          <div class="menu-subgroup-head">
            <h3 class="menu-subgroup-title">${escapeHtml(groupName)}</h3>
            <span class="menu-subgroup-count">${groupItems.length}</span>
          </div>
          <div class="menu-subgroup-grid">${cardsHtml}</div>
        </div>
      `;
    })
    .join("");
}
