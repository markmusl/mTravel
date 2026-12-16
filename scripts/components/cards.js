import { showOverlay } from "./overlay.js";

// Клик по карточке (.card) открывает окно с её названием и описанием.
// Карточек на страницах пока нет; router.js вызывает initCards() после каждой страницы.
export function initCards() {
  const heading = document.querySelector("#windowHeading");
  const text = document.querySelector("#windowText");

  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", () => {
      showOverlay();
      if (heading) heading.textContent = card.querySelector("#cardTitle")?.textContent ?? "";
      if (text) text.textContent = card.querySelector("#cardDescription")?.textContent ?? "";
    });
  });
}
