// Точка входа: единственный файл, подключённый в index.html.
// Что где лежит — см. README.md, раздел «JavaScript».
import { PATHS, loadHTML } from "./helpers.js";
import { startRouter } from "./router.js";

// навбар и футер общие для всех страниц — грузим их одновременно
await Promise.all([
  loadHTML("#navbar", `${PATHS.components}/navbar.html`),
  loadHTML("#footer", `${PATHS.components}/footer.html`),
]);
startRouter();
