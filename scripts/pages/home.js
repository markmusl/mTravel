import { renderCountryButtons } from "../components/country-buttons.js";

// Код главной страницы. Запускается после того, как home.html появился на странице.
export function initHome() {
  renderCountryButtons(document.querySelector("#homeLocations"), "liquid-button");
}
