import { PATHS, state, fetchHTML } from "./helpers.js";
import { initCards } from "./components/cards.js";
import { initHome } from "./pages/home.js";
import { initGalerie } from "./pages/galerie.js";
import { initRegister } from "./pages/registration.js";

// ─────────────────────────────────────────────────────────────────────────────
// Таблица страниц. Ключ — то, что в адресе после "#/":  index.html#/galerie
//   file  — HTML-файл страницы (html/pages/)
//   title — заголовок вкладки
//   init  — (необязательно) функция страницы из scripts/pages/, запускается после показа
//
// Новая страница: 1) html/pages/имя.html  2) строка здесь
//                 3) ссылка <a href="#/имя" data-page="имя"> в html/components/navbar.html
// ─────────────────────────────────────────────────────────────────────────────
const pages = {
  home: { file: `${PATHS.pages}/home.html`, title: "mTravel", init: initHome },
  galerie: {
    file: `${PATHS.pages}/galerie.html`,
    title: "mTravel | galerie",
    init: initGalerie,
  },
  sobre: { file: `${PATHS.pages}/sobre.html`, title: "mTravel | sobre" },
  register: {
    file: `${PATHS.pages}/registration.html`,
    title: "mTravel | registration",
    init: initRegister,
  },
};

// Адрес  index.html#/galerie  →  "galerie". Пустой или неизвестный → "home"
function getPageName() {
  const name = location.hash.replace(/^#\/?/, "").split("/")[0];
  return pages[name] ? name : "home";
}

// Подсвечивает в навбаре пункт текущей страницы
function highlightNavbar() {
  document.querySelectorAll("#navbar .nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.page === state.currentPage);
  });
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function showPage(name) {
  const isFirstPage = state.currentPage === null; // самая первая загрузка сайта
  state.currentPage = name;
  const page = pages[name];

  // исчезает и появляется всё, что меняется между страницами: контент и футер
  // (иначе футер «прыгает», когда меняется высота страницы)
  const fading = document.querySelectorAll("#page, #footer");
  const main = document.querySelector("#page");

  // 1. старая страница плавно исчезает, а новая в это время скачивается.
  // Скачиваем, но НЕ вставляем: иначе страница сменилась бы раньше, чем растворилась старая.
  fading.forEach((item) => item.classList.add("is-leaving"));
  const fadeTime = isFirstPage
    ? 0
    : parseFloat(getComputedStyle(main).transitionDuration) * 1000 || 0;
  const [html] = await Promise.all([fetchHTML(page.file), wait(fadeTime)]);

  // пока грузилось, пользователь мог кликнуть дальше — тогда эта страница не нужна
  if (name !== state.currentPage) return;

  // 2. старая страница уже невидима — меняем её на новую и всё настраиваем
  if (html !== null) main.innerHTML = html;
  document.title = page.title;
  window.scrollTo(0, 0);
  if (html !== null && page.init) {
    try {
      page.init();
    } catch (error) {
      console.error(`Ошибка на странице "${name}":`, error); // не ломаем навбар
    }
  }
  initCards();
  highlightNavbar();

  // 3. новая страница плавно появляется
  void main.offsetHeight; // заставляет браузер «зафиксировать» невидимое состояние
  fading.forEach((item) => item.classList.remove("is-leaving"));
}

export function startRouter() {
  // клик по <a href="#/galerie"> меняет адрес, браузер сам шлёт hashchange
  window.addEventListener("hashchange", () => showPage(getPageName()));
  showPage(getPageName());
}
