import TrackRow from "./_TrackRow";
import { tbody } from "./createTableElement";
import type { Track } from "../types/Track";
import player from "./_AudioPlayer";

// хранение строк по id
const trackRows = new Map<number, TrackRow>();

export default function renderTracks(array: Track[], isFavoritesList = false) {
  console.log("renderTracks получил:", array);
  tbody.innerHTML = "";
  trackRows.clear();

  array.forEach((item) => {
    const tableRow = new TrackRow(
      item,
      onFavoriteToggle, // общий колбэк для синхронизации
      (id) => player.playTrackById(id),
      isFavoritesList
    );
    trackRows.set(item.id, tableRow);
    tbody.append(tableRow.getElement());
  });
}

// колбэк для синхронизации избранного
function onFavoriteToggle(trackId: number, isFav: boolean) {
  const row = trackRows.get(trackId);

  // если строка есть и это не список "Избранное" → обновляем сердечко
  if (row && !row["isInFavoritesList"]) {
    row.isFavorite = isFav;
  }
}

// // колбэк, вызываемый из TrackRow при изменении избранного

// function onFavoriteToggle(trackId: number, isFav: boolean) {
//   const row = trackRows.get(trackId);
//   if (row && !row["isInFavoritesList"]) {
//     row.isFavorite = isFav;
//   }

//   // найдём кнопку в основном списке и снимем/поставим active
//   const favBtn = document.querySelector<HTMLButtonElement>(
//     `.audio__track-row[data-id="${trackId}"] .btn__favorite`
//   );
//   if (favBtn) {
//     favBtn.classList.toggle("active", isFav);
//   }
// }

// function onFavoriteToggle(trackId: number, isFav: boolean) {
//   const row = trackRows.get(trackId);
//   if (row && !row["isInFavoritesList"]) {
//     row.isFavorite = isFav;
//   }
// }





// import TrackRow from "./_TableRow";
// import { tbody } from "./createTableElement";
// import type { Track } from "../types/Track";
// import player from "./_AudioPlayer";

// export default function renderTracks(array: Track[]) {
//   console.log("renderTracks получил:", array);
//   tbody.innerHTML = "";

//   array.forEach((item) => {
//     const tableRow = new TrackRow(item, undefined, (id) =>
//       player.playTrackById(id)
//     );
//     tbody.append(tableRow.getElement());
//   });
// }
