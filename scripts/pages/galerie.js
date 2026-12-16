import { countries } from "../countries.js";
import { state } from "../helpers.js";
import { renderCountryButtons, scrollToCountry } from "../components/country-buttons.js";
import { createCountrySection } from "../components/country-section.js";

// Код страницы галереи. Запускается после того, как galerie.html появился на странице.
export function initGalerie() {
  renderCountryButtons(document.querySelector("#locationsList"), "liquid-button");

  const content = document.querySelector("#galerieContent");
  countries.forEach((country) => createCountrySection(content, country));

  // пришли с главной по кнопке страны — прокручиваем к ней
  if (state.pendingCountry) {
    scrollToCountry(state.pendingCountry);
    state.pendingCountry = null;
  }
}
