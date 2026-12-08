export const APP_VERSION = "2026.12.08.1";

const VERSION_STORAGE_KEY = "mardonio_app_version_v1";
const RELOAD_GUARD_KEY = "mardonio_reloaded_version_v1";
const CHECK_THROTTLE_MS = 15000;

let swRegistration = null;
let lastCheckAt = 0;
let isReloading = false;

function reloadWithVersion(version) {
  if (isReloading) {
    return;
  }
  isReloading = true;
  const nextUrl = new URL(window.location.href);
  nextUrl.searchParams.set("_v", version);
  window.location.replace(nextUrl.toString());
}

function cleanVersionQueryParam() {
  const currentUrl = new URL(window.location.href);
  if (!currentUrl.searchParams.has("_v")) {
    return;
  }
  currentUrl.searchParams.delete("_v");
  window.history.replaceState(null, "", currentUrl.toString());
}

async function clearBrowserCaches() {
  if (!("caches" in window)) {
    return;
  }
  const keys = await window.caches.keys();
  await Promise.all(keys.map((key) => window.caches.delete(key)));
}

export async function checkRemoteVersion() {
  const now = Date.now();
  if (now - lastCheckAt < CHECK_THROTTLE_MS) {
    return;
  }
  lastCheckAt = now;

  try {
    const response = await fetch(`./version.json?t=${now}`, {
      cache: "no-store",
    });
    if (!response.ok) {
      return;
    }
    const data = await response.json();
    const remoteVersion = typeof data?.version === "string" ? data.version.trim() : "";
    if (!remoteVersion) {
      return;
    }

    if (remoteVersion === APP_VERSION) {
      try {
        localStorage.setItem(VERSION_STORAGE_KEY, APP_VERSION);
      } catch {
        // Ignorar si storage no está disponible
      }
      cleanVersionQueryParam();
      return;
    }

    try {
      if (sessionStorage.getItem(RELOAD_GUARD_KEY) === remoteVersion) {
        return;
      }
      sessionStorage.setItem(RELOAD_GUARD_KEY, remoteVersion);
      localStorage.setItem(VERSION_STORAGE_KEY, remoteVersion);
    } catch {
      // Ignorar si storage no está disponible
    }

    await clearBrowserCaches();
    if (swRegistration) {
      try {
        await swRegistration.update();
      } catch {
        // Ignorar error de red al actualizar SW
      }
    }
    reloadWithVersion(remoteVersion);
  } catch {
    // Sin conexión o error temporal: mantener sesión actual
  }
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    return;
  }

  let hadController = Boolean(navigator.serviceWorker.controller);

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController) {
      hadController = true;
      return;
    }
    try {
      const marker = `sw-${APP_VERSION}`;
      if (sessionStorage.getItem(RELOAD_GUARD_KEY) === marker) {
        return;
      }
      sessionStorage.setItem(RELOAD_GUARD_KEY, marker);
    } catch {
      // Ignorar si storage no está disponible
    }
    reloadWithVersion(APP_VERSION);
  });

  navigator.serviceWorker
    .register(`./sw.js?v=${APP_VERSION}`, { updateViaCache: "none" })
    .then((registration) => {
      swRegistration = registration;
      registration.update().catch(() => {});
    })
    .catch(() => {
      // Ignorar si SW no está soportado en el contexto actual
    });
}

export function initUpdateChecker() {
  registerServiceWorker();
  checkRemoteVersion();

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      checkRemoteVersion();
    }
  });

  window.addEventListener("focus", () => {
    checkRemoteVersion();
  });
}
