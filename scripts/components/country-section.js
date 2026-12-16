import { PATHS, el } from "../helpers.js";
import { createPlaylist } from "./playlist.js";

// Форматы фото, которые пробуем по очереди (у России .jpg, у Казахстана .jpeg)
const FORMATS = ["jpeg", "jpg", "png", "webp"];

// Пробует загрузить картинку: вернёт <img>, если файл есть, и null, если нет
function tryLoadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

// Кладёт в container фото из папки countries/<folder>/ : 01, 02, 03 ...
// Идёт по номерам, пока файлы находятся. Фото нет вообще — убирает пустой блок.
async function loadPhotos(folder, container) {
  let formats = FORMATS;

  for (let i = 1; ; i++) {
    const number = String(i).padStart(2, "0");
    let photo = null;

    for (const format of formats) {
      photo = await tryLoadImage(`${PATHS.countries}/${folder}/${number}.${format}`);
      if (photo) {
        formats = [format, ...FORMATS.filter((f) => f !== format)]; // рабочий формат пробуем первым
        break;
      }
    }

    if (!photo) break; // файла с таким номером нет — фото закончились
    photo.className = "galerie-photo";
    photo.alt = `${folder} ${number}`;
    container.append(photo);
  }

  if (!container.children.length) container.remove();
}

// Создаёт секцию страны (флаг, название, дата, описание, плейлист, фото)
// и кладёт её в container. country — объект из scripts/countries.js
export function createCountrySection(container, country) {
  const { name, flag, date, description, playlist, folder = name } = country;

  const section = el("section", "galerie-container");
  section.dataset.country = name; // по этой метке находим секцию при клике на кнопку

  // шапка: слева текст, справа кнопка плейлиста
  const header = el("div", "moment-data");
  const info = el("div", "info-left");
  info.append(
    el("h3", "moment-flag", flag),
    el("h3", "moment-location", name),
    el("h4", "moment-date", date),
  );
  if (description?.trim()) info.append(el("p", "moment-description", description)); // нет текста — нет абзаца
  header.append(info);
  if (playlist?.trim()) header.append(createPlaylist(playlist.trim())); // нет ссылки — нет кнопки

  const photos = el("div", "photos-container");
  loadPhotos(folder, photos);

  section.append(header, photos);
  container.append(section);
}
