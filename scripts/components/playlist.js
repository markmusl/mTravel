import { PATHS, el } from "../helpers.js";
import { showOverlay, hideOverlay } from "./overlay.js";

const ICON_UP = `${PATHS.icons}/chevron.up.svg`;
const ICON_DOWN = `${PATHS.icons}/chevron.down.svg`;

// Создаёт блок «кнопка playlist + плеер, который появляется при наведении».
// link — обычная ссылка Apple Music (та, что даёт «Поделиться»).
export function createPlaylist(link) {
  const block = el("div", "info-right");

  const button = el("a", "button playlist-button", "playlist");
  const icon = el("img", "button-icon");
  icon.src = ICON_UP;
  button.append(icon);

  const player = el("iframe", "playlist-window is-hidden");
  player.allow = "autoplay *; encrypted-media *";
  player.setAttribute("frameborder", "0");
  player.setAttribute(
    "sandbox",
    "allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation",
  );

  block.append(button, player);

  block.addEventListener("mouseenter", () => {
    // плеер грузим только при первом наведении, а не при открытии страницы
    if (!player.src) player.src = link.replace("music.apple.com", "embed.music.apple.com");
    player.classList.remove("is-hidden");
    button.classList.add("is-active");
    icon.src = ICON_DOWN;
    showOverlay({ clickThrough: true });
  });

  block.addEventListener("mouseleave", () => {
    player.classList.add("is-hidden");
    button.classList.remove("is-active");
    icon.src = ICON_UP;
    hideOverlay();
  });

  return block;
}
