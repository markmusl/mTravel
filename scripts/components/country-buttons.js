import { countries } from "../countries.js";
import { state, el } from "../helpers.js";

// Плавно прокручивает к секции страны (у секции есть метка data-country)
export function scrollToCountry(name) {
  document.querySelector(`[data-country="${name}"]`)?.scrollIntoView({ behavior: "smooth" });
}

// Клик по кнопке страны
function goToCountry(name) {
  if (state.currentPage === "galerie") {
    scrollToCountry(name); // мы уже в галерее — просто прокручиваем
  } else {
    state.pendingCountry = name; // запомним страну, откроем галерею,
    location.hash = "#/galerie"; // а прокрутит pages/galerie.js, когда секции появятся
  }
}

// Кладёт в container по кнопке на каждую страну.
// buttonClass: вид кнопки — "liquid-button" (стеклянная) или "button" (чёрная)
export function renderCountryButtons(container, buttonClass) {
  countries.forEach((country) => {
    const button = el("div", buttonClass, `${country.flag}  ${country.name}`);
    button.addEventListener("click", () => goToCountry(country.name));
    container.append(button);
  });
}
