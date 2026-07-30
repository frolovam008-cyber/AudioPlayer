// // import renderTracks from "./tracksRender/syncTracks";
// import type { Track } from "../types/Track";

// let page = 0;
// const LIMIT = 10;
// let isLoading = false;
// let observer: IntersectionObserver | null = null;

// export function lazyInit(allTracks: Track[], isFavoritesList = false) {
//   const tbody = document.querySelector("tbody");
//   if (!tbody) return;

//   tbody.innerHTML = "";
//   page = 0;

//   if (observer) {
//     observer.disconnect();
//     observer = null;
//   }

//   loadNext(allTracks, isFavoritesList);

//   const trigger = document.createElement("div");
//   trigger.id = "lazy-trigger";
//   trigger.style.height = "1px";
//   tbody.after(trigger);

//   observer = new IntersectionObserver((entries) => {
//     if (entries[0].isIntersecting) {
//       loadNext(allTracks, isFavoritesList);
//     }
//   });

//   observer.observe(trigger);
// }

// function loadNext(allTracks: Track[], isFavoritesList: boolean) {
//   if (isLoading) return;
//   isLoading = true;

//   const start = page * LIMIT;
//   const slice = allTracks.slice(start, start + LIMIT);

//   if (!slice.length) {
//     if (observer) observer.disconnect();
//     isLoading = false;
//     return;
//   }

//   // renderTracks(slice, isFavoritesList);
//   page++;
//   isLoading = false;
// }
