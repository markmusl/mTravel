// Затемнение поверх страницы (<div id="overlayWindow"> в index.html).
const overlay = document.querySelector("#overlayWindow");

// clickThrough: клики проходят сквозь затемнение (нужно для плеера)
export function showOverlay({ clickThrough = false } = {}) {
  if (!overlay) return;
  overlay.classList.remove("is-hidden");
  overlay.style.pointerEvents = clickThrough ? "none" : "";
}

export function hideOverlay() {
  if (!overlay) return;
  overlay.classList.add("is-hidden");
  overlay.style.pointerEvents = "";
}
