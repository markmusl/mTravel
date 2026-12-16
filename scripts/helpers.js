// Мелкие помощники, которые нужны сразу многим файлам.
// Нужна своя общая функция или константа для всего сайта? Добавляй сюда.

// ── Пути к папкам (начинаются с "/" — это корень проекта) ────────────────────
export const PATHS = {
  components: "/html/components",
  pages: "/html/pages",
  icons: "/materials/icons",
  countries: "/materials/images/countries",
};

// ── Общее состояние: один объект на весь сайт ────────────────────────────────
export const state = {
  currentPage: null, // имя открытой страницы: "home", "galerie", ...
  pendingCountry: null, // страна, к которой надо прокрутить после открытия галереи
};

// ── Создать элемент: el("h3", "moment-flag", "🇰🇿") ──────────────────────────
// className может содержать несколько классов: "button playlist-button"
export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// ── Скачать HTML-файл и вернуть его текст ────────────────────────────────────
// Ничего не вставляет на страницу. Если файла нет — вернёт null.
export async function fetchHTML(file) {
  const response = await fetch(file);
  if (!response.ok) {
    console.error(`Не загрузилось: ${file} (${response.status})`);
    return null;
  }
  return response.text();
}

// ── Загрузить HTML-файл внутрь элемента ──────────────────────────────────────
// loadHTML("#navbar", "/html/components/navbar.html")
// Возвращает true, если получилось, и false, если файла нет.
export async function loadHTML(selector, file) {
  const target = document.querySelector(selector);
  if (!target) {
    console.error(`loadHTML: на странице нет элемента ${selector}`);
    return false;
  }

  const html = await fetchHTML(file);
  if (html === null) return false;

  target.innerHTML = html;
  return true;
}
