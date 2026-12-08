/**
 * Módulo de retención FidelizaCard para Mardonio Chicharronería Café.
 * Persiste sellos en localStorage y gestiona canje sin diálogos nativos.
 */
const STORAGE_KEY = "mardonio_fideliza_v1";

function loadStamps(goal) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return 2; // Estado inicial de demostración: 2 sellos ya cargados
    }
    const parsed = Number.parseInt(raw, 10);
    if (Number.isNaN(parsed) || parsed < 0) {
      return 0;
    }
    return Math.min(parsed, goal);
  } catch {
    return 2;
  }
}

function saveStamps(count) {
  try {
    localStorage.setItem(STORAGE_KEY, String(count));
  } catch {
    // Ignorar en entornos sin storage disponible
  }
}

function buildMiniQrSvg(code) {
  const cells = [];
  let seed = 0;
  for (let i = 0; i < code.length; i += 1) {
    seed = (seed * 31 + code.charCodeAt(i)) % 997;
  }

  for (let row = 0; row < 9; row += 1) {
    for (let col = 0; col < 9; col += 1) {
      const isCorner =
        (row < 3 && col < 3) ||
        (row < 3 && col > 5) ||
        (row > 5 && col < 3);
      const active = isCorner || ((row * 7 + col * 13 + seed) % 3 === 0);
      if (active) {
        cells.push(
          `<rect x="${col * 12}" y="${row * 12}" width="10" height="10" rx="2" fill="#141A17" />`
        );
      }
    }
  }

  return `<svg viewBox="0 0 108 108" width="142" height="142" aria-label="Código QR ${code}">${cells.join("")}</svg>`;
}

export function createFidelizaController({ goal, rewardText, onToast, onModalOpen, onModalClose }) {
  let stamps = loadStamps(goal);

  const elements = {
    vipCard: document.getElementById("vip-card"),
    vipCounter: document.getElementById("vip-counter"),
    fabCount: document.getElementById("fab-count"),
    stampsGrid: document.getElementById("stamps-grid"),
    statusText: document.getElementById("vip-status-text"),
    btnAddStamp: document.getElementById("btn-add-stamp"),
    btnRedeem: document.getElementById("btn-redeem-reward"),
    btnReset: document.getElementById("btn-reset-stamps"),
    redeemQrBox: document.getElementById("redeem-qr-box"),
    redeemCodeText: document.getElementById("redeem-code-text"),
    btnConfirmRedeem: document.getElementById("btn-confirm-redeem"),
  };

  function render() {
    const remaining = Math.max(0, goal - stamps);
    const completed = stamps >= goal;

    elements.vipCounter.textContent = `${stamps} / ${goal}`;
    elements.fabCount.textContent = `${stamps}/${goal}`;
    elements.vipCard.classList.toggle("is-complete", completed);

    elements.statusText.textContent = completed
      ? `¡Listo! Ya puedes canjear ${rewardText}`
      : `Te faltan ${remaining} ${remaining === 1 ? "compra" : "compras"} para tu café gratis`;

    elements.btnRedeem.disabled = !completed;
    elements.btnAddStamp.disabled = completed;

    elements.stampsGrid.innerHTML = Array.from({ length: goal }, (_, idx) => {
      const isStamped = idx < stamps;
      const icon = isStamped ? "★" : "○";
      return `
        <div class="stamp-slot ${isStamped ? "is-stamped" : ""}" role="listitem" aria-label="Sello ${idx + 1} ${isStamped ? "completado" : "pendiente"}">
          <span>${icon}</span>
          <span class="stamp-num">#${idx + 1}</span>
        </div>
      `;
    }).join("");
  }

  function addStamp() {
    if (stamps >= goal) {
      onToast("¡Tarjeta llena! Ya puedes canjear tu café gratis.");
      return;
    }
    stamps += 1;
    saveStamps(stamps);
    render();
    if (stamps >= goal) {
      onToast("¡5/5 sellos completados! Café gratis desbloqueado.");
    } else {
      onToast(`Sello #${stamps} registrado en caja.`);
    }
  }

  function resetStamps() {
    stamps = 0;
    saveStamps(stamps);
    render();
    onToast("Demo reiniciada a 0 sellos.");
  }

  function openRedeem() {
    if (stamps < goal) {
      return;
    }
    const code = `MRD-${String(1000 + Math.floor(Math.random() * 8999))}`;
    elements.redeemCodeText.textContent = code;
    elements.redeemQrBox.innerHTML = buildMiniQrSvg(code);
    onModalOpen("modal-redeem");
  }

  function confirmRedeem() {
    stamps = 0;
    saveStamps(stamps);
    render();
    onModalClose("modal-redeem");
    onToast("Café gratis canjeado. ¡Tarjeta lista para un nuevo ciclo!");
  }

  function init() {
    elements.btnAddStamp.addEventListener("click", addStamp);
    elements.btnReset.addEventListener("click", resetStamps);
    elements.btnRedeem.addEventListener("click", openRedeem);
    elements.btnConfirmRedeem.addEventListener("click", confirmRedeem);
    render();
  }

  return { init, render };
}
