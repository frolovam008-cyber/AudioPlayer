import type { Track } from "../types/Track";
import renderTracks from "./tracksRender/syncTracks";

export default function paginate(
  array: Track[],
  itemsPerPage: number,
  tableContainer: HTMLElement,
  isFavoritesList = false
) {
  let currentPage = 0;
  const totalPages = Math.ceil(array.length / itemsPerPage);

  // Создаём контейнер для кнопок пагинации внутри tableContainer
  let paginationContainer = tableContainer.querySelector(
    ".audio__pagination-list"
  ) as HTMLUListElement | null;
  if (!paginationContainer) {
    paginationContainer = document.createElement("ul");
    paginationContainer.classList.add("audio__pagination-list");

    const table = tableContainer.querySelector(".audio__table");
    if (table) {
      // вставляем перед таблицей
      tableContainer.insertBefore(paginationContainer, table);
    } else {
      // Если таблицы нет, просто добавляем в конец контейнера
      tableContainer.append(paginationContainer);
    }
  }

  function showPage(page: number) {
    const startIndex = page * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageItems = array.slice(startIndex, endIndex);

    renderTracks(pageItems, isFavoritesList);
    updateActiveButtonStates();
  }

  function createButtons() {
    paginationContainer!.innerHTML = "";

    for (let i = 0; i < totalPages; i++) {
      const button = document.createElement("button");
      button.textContent = (i + 1).toString();
      button.classList.add("btn__style", "btn--pagination");
      const li = document.createElement("li");
      li.classList.add("audio__pagination-item");
      li.appendChild(button);
      button.addEventListener("click", () => {
        currentPage = i;
        showPage(currentPage);
      });

      if (!paginationContainer) return; // защита
      paginationContainer.append(li);
    }
  }

  function updateActiveButtonStates() {
    const buttons = paginationContainer!.querySelectorAll("button");
    buttons.forEach((btn, index) => {
      btn.classList.toggle("active", index === currentPage);
    });
  }

  // Инициализация
  createButtons();
  showPage(currentPage);
}
