// import { el } from "redom";
// import type { Track } from "../types/Track";
// import createIcon from "./createIcon";
// import { getTrackImage, DEFAULT_IMAGE } from "./getTrackImageAudio";
// import addToFavorites from "../api/addToFavorites";
// import removeFromFavorites from "../api/removeFromFavorites";
// import TrackCard from "./_TrackCard";
// import player from "./_AudioPlayer";

// export default class TrackRow {
//   private _track: Track;
//   private _isFavorite = false;
//   private _onFavoriteToggle?: (id: number, isFav: boolean) => void;
//   private _onPlay?: (id: number) => void;
//   private isInFavoritesList = false;
//   private row!: HTMLTableRowElement;
//   private favBtn!: HTMLButtonElement;
//   private unsubscribePlayer?: () => void;

//   constructor(
//     trackData: Track,
//     onFavoriteToggle?: (id: number, isFav: boolean) => void,
//     onPlay?: (id: number) => void,
//     isInFavoritesList = false
//   ) {
//     this._track = trackData;
//     this._onFavoriteToggle = onFavoriteToggle;
//     this._onPlay = onPlay;
//     this.isInFavoritesList = isInFavoritesList;
//   }

//   getElement() {
//     if (this.row) return this.row;

//     const tdId = el("td", this._track.id.toString());

//     const imgEl = el("img.audio__track-cover", {
//       src: getTrackImage(this._track),
//       alt: this._track.title,
//     }) as HTMLImageElement;
//     imgEl.onerror = () => (imgEl.src = DEFAULT_IMAGE);

//     const playBtn = el("button.btn.audio__track-play", {
//       type: "button",
//     }) as HTMLButtonElement;
//     const iconWrapper = el("span.audio__icon-wrapper");
//     playBtn.append(imgEl, iconWrapper);

//     const titleEl = el("div.audio__track-title", this._track.title);
//     const artistEl = el("div.audio__track-artist", this._track.artist);
//     const textWrap = el("div.audio__track-text", titleEl, artistEl);
//     const tdInfo = el("td.audio__track-info", playBtn, textWrap);

//     const tdAlbum = el(
//       "td.audio__track-album",
//       this._track.album || this._track.title || this._track.artist
//     );
//     const tdDate = el(
//       "td.audio__track-date",
//       this.timeAgo(this._track.created_at)
//     );

//     this.favBtn = this.isInFavoritesList
//       ? (el(
//           "button.btn.btn__remove",
//           createIcon("icon-x", 20, 20, "icon-x")
//         ) as HTMLButtonElement)
//       : (el(
//           "button.btn.btn__favorite",
//           createIcon("icon-heart", 20, 20, "icon-heart")
//         ) as HTMLButtonElement);

//     this.favBtn.addEventListener("click", () => this.toggleFavorite());
//     const tdActions = el("td.audio__track-actions", this.favBtn);

//     this.row = el(
//       "tr.audio__track-row",
//       tdId,
//       tdInfo,
//       tdAlbum,
//       tdDate,
//       tdActions
//     ) as HTMLTableRowElement;

//     playBtn.addEventListener("click", (e) => {
//   e.stopPropagation();

//   if (player.isPlaying(this._track.id)) {
//     player.pauseTrackById(this._track.id);
//     } else {
    
//     player.playTrackById(this._track.id);

//     const card = new TrackCard(this._track);
//     card.mountToTrackCardContainer();
//     this._onPlay?.(this._track.id);
//   }
// });


//     // подписка на изменение состояния плеера
//     this.unsubscribePlayer = player.onStateChange((id, isPlaying) => {
//       iconWrapper.innerHTML = "";
//       if (id === this._track.id && isPlaying) {
//         iconWrapper.append(
//           createIcon("icon-pause", 32, 32, "audio__icon-play")
//         );
//         this.row.classList.add("playing");
//       } else {
//         iconWrapper.append(createIcon("icon-play", 32, 32, "audio__icon-play"));
//         this.row.classList.remove("playing");
//       }
//     });

//     if (this._track.is_favorite && !this.isInFavoritesList) {
//       this.isFavorite = true;
//     }

//     return this.row;
//   }

//   get isFavorite() {
//     return this._isFavorite;
//   }
//   set isFavorite(val: boolean) {
//     this._isFavorite = val;
//     if (!this.isInFavoritesList && this.favBtn) {
//       this.favBtn.classList.toggle("active", val);
//     }
//   }

//   private async toggleFavorite() {
//     const token = localStorage.getItem("token");
//     if (!token) return console.error("Нет токена");

//     if (this.isInFavoritesList) {
//       const res = await removeFromFavorites(this._track.id);
//       if (res) {
//         this._track.is_favorite = false;
//         this._onFavoriteToggle?.(this._track.id, false);
//         this.unsubscribePlayer?.();
//         this.row.remove();
//       }
//     } else {
//       if (this._isFavorite) {
//         const res = await removeFromFavorites(this._track.id);
//         if (res) {
//           this.isFavorite = false;
//           this._track.is_favorite = false;
//           this._onFavoriteToggle?.(this._track.id, false);
//         }
//       } else {
//         const res = await addToFavorites(this._track.id);
//         if (res) {
//           this.isFavorite = true;
//           this._track.is_favorite = true;
//           this._onFavoriteToggle?.(this._track.id, true);
//         }
//       }
//     }
//   }

//   private timeAgo(dateStr?: string): string {
//     if (!dateStr) return "—";
//     const now = new Date();
//     const date = new Date(dateStr);
//     if (isNaN(date.getTime())) return "—";
//     const diffMs = now.getTime() - date.getTime();
//     const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
//     if (diffDays === 0) return "Сегодня";
//     if (diffDays === 1) return "Вчера";
//     return `${diffDays} дн. назад`;
//   }
// }

// import { el } from "redom";
// import type { Track } from "../types/Track";
// import createIcon from "./createIcon";
// import { getTrackImage, DEFAULT_IMAGE } from "./getTrackImageAudio";
// import addToFavorites from "../api/addToFavorites";
// import removeFromFavorites from "../api/removeFromFavorites";
// import TrackCard from "../components/_TrackCard";

// export default class TrackRow {
//   private _track: Track;
//   private _isFavorite = false;
//   private _onFavoriteToggle?: (id: number, isFav: boolean) => void;
//   private _onPlay?: (id: number) => void;
//   private isInFavoritesList = false; // true → если этот Row отрисован в списке "Избранное"

//   // DOM
//   private row!: HTMLTableRowElement;
//   private favBtn!: HTMLButtonElement;

//   constructor(
//     trackData: Track,
//     onFavoriteToggle?: (id: number, isFav: boolean) => void,
//     onPlay?: (id: number) => void,
//     isInFavoritesList = false
//   ) {
//     this._track = trackData;
//     this._onFavoriteToggle = onFavoriteToggle;
//     this._onPlay = onPlay;
//     this.isInFavoritesList = isInFavoritesList;
//   }

//   getElement() {
//     if (this.row) return this.row;

//     // === основные ячейки ===
//     const tdId = el("td", this._track.id.toString());
//     const imgEl = el("img.audio__track-cover", {
//       src: getTrackImage(this._track),
//       alt: this._track.title,
//     }) as HTMLImageElement;
//     imgEl.onerror = () => (imgEl.src = DEFAULT_IMAGE);

//     const playBtn = el("button.btn.audio__track-play", { type: "button" }) as HTMLButtonElement;
//     playBtn.append(imgEl, createIcon("icon-play", 32, 32, "audio__icon-play"));

//     const titleEl = el("div.audio__track-title", this._track.title);
//     const artistEl = el("div.audio__track-artist", this._track.artist);
//     const textWrap = el("div.audio__track-text", titleEl, artistEl);
//     const tdInfo = el("td.audio__track-info", playBtn, textWrap);

//     const tdAlbum = el(
//       "td.audio__track-album",
//       this._track.album || this._track.title || this._track.artist
//     );
//     const tdDate = el("td.audio__track-date", this.timeAgo(this._track.created_at));

//     // === кнопка избранного / удалить ===
//     if (this.isInFavoritesList) {
//       // крестик
//       this.favBtn = el(
//         "button.btn.btn__remove",
//         createIcon("icon-x", 20, 20, "icon-x")
//       ) as HTMLButtonElement;
//     } else {
//       // сердце
//       this.favBtn = el(
//         "button.btn.btn__favorite",
//         createIcon("icon-heart", 20, 20, "icon-heart")
//       ) as HTMLButtonElement;
//     }
//     this.favBtn.addEventListener("click", () => this.toggleFavorite());

//     // === действия ===
//     const tdActions = el("td.audio__track-actions", this.favBtn);

//     // === строка ===
//     this.row = el(
//       "tr.audio__track-row",
//       tdId,
//       tdInfo,
//       tdAlbum,
//       tdDate,
//       tdActions
//     ) as HTMLTableRowElement;

//     // обработчик play
//     playBtn.addEventListener("click", (e) => {
//   e.stopPropagation(); // чтобы клик не прокатывался на всю строку

//   // --- остановка других строк ---
//   document.querySelectorAll(".audio__track-row.playing").forEach((r) => {
//     r.classList.remove("playing");

//     // останавливаем аудио в карточке, если есть
//     const asideAudio = document.querySelector(".audio__aside audio") as HTMLAudioElement;
//     if (asideAudio && !asideAudio.paused) {
//       asideAudio.pause();
//       asideAudio.currentTime = 0;
//     }
//   });

//   // подсветка текущей строки
//   this.row.classList.add("playing");

//   // вызываем колбек play
//   this._onPlay?.(this._track.id);

//   // --- открываем карточку ---
//   const card = new TrackCard(this._track);
//   card.mountToAside();
// });

//     // playBtn.addEventListener("click", (e) => {
//     //   e.stopPropagation();
//     //   this._onPlay?.(this._track.id);
//     //   document.querySelectorAll(".audio__track-row.playing")
//     //     .forEach(r => r.classList.remove("playing"));
//     //   this.row.classList.add("playing");
//     // });

//     // подсветим, если уже в избранном
//     if (this._track.is_favorite && !this.isInFavoritesList) {
//       this.isFavorite = true;
//     }

//     return this.row;
//   }

//   // === Favorite state ===
//   get isFavorite() {
//     return this._isFavorite;
//   }
//   set isFavorite(val: boolean) {
//     this._isFavorite = val;
//     if (!this.isInFavoritesList && this.favBtn) {
//       this.favBtn.classList.toggle("active", val);
//     }
//   }

//   // === логика избранного ===
// private async toggleFavorite() {
//   const token = localStorage.getItem("token");
//   if (!token) {
//     console.error("Нет токена, пользователь не авторизован");
//     return;
//   }

//   if (this.isInFavoritesList) {
//     // удаляем из избранного (список "Избранное")
//     const res = await removeFromFavorites(this._track.id);
//     if (res) {
//       this._track.is_favorite = false;   // локально снимаем флаг
//       this._onFavoriteToggle?.(this._track.id, false);
//       this.row.remove();                 // убираем строку
//     }
//   } else {
//     if (this._isFavorite) {
//       //  убираем из избранного (основной список)
//       const res = await removeFromFavorites(this._track.id);
//       if (res) {
//         this.isFavorite = false;
//         this._track.is_favorite = false;
//         this._onFavoriteToggle?.(this._track.id, false);
//       }
//     } else {
//       // добавляем в избранное
//       const res = await addToFavorites(this._track.id);
//       if (res) {
//         this.isFavorite = true;
//         this._track.is_favorite = true;
//         this._onFavoriteToggle?.(this._track.id, true);
//       }
//     }
//   }
// }

//   private timeAgo(dateStr?: string): string {
//     if (!dateStr) return "—";
//     const now = new Date();
//     const date = new Date(dateStr);
//     if (isNaN(date.getTime())) return "—";
//     const diffMs = now.getTime() - date.getTime();
//     const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
//     if (diffDays === 0) return "Сегодня";
//     if (diffDays === 1) return "Вчера";
//     return `${diffDays} дн. назад`;
//   }
// }

// import { el } from "redom";
// import type { Track } from "../types/Track";
// import createIcon from "./createIcon";
// import { getTrackImage, DEFAULT_IMAGE } from "./getTrackImageAudio";
// import addToFavorites from "../api/addToFavorites";
// import removeFromFavorites from "../api/removeFromFavorites";

// export default class TrackRow {
//   private _track: Track;
//   private _isFavorite = false;
//   private _onFavoriteToggle?: (id: number, isFav: boolean) => void;
//   private _onPlay?: (id: number) => void;

//   // DOM-элементы
//   private row!: HTMLTableRowElement;
//   private tdId!: HTMLElement;
//   private imgEl!: HTMLImageElement;
//   private titleEl!: HTMLElement;
//   private artistEl!: HTMLElement;
//   private albumEl!: HTMLElement;
//   private dateEl!: HTMLElement;
//   private durationEl!: HTMLElement;
//   private favBtn!: HTMLButtonElement;
//   private linkEl!: HTMLAnchorElement;

//   constructor(
//     trackData: Track,
//     onFavoriteToggle?: (id: number, isFav: boolean) => void,
//     onPlay?: (id: number) => void
//   ) {
//     this._track = trackData;
//     this._onFavoriteToggle = onFavoriteToggle;
//     this._onPlay = onPlay;
//   }

//   getElement() {
//     if (this.row) return this.row; // уже создано

//     // ID
//     this.tdId = el("td", this._track.id.toString());

//     // Кнопка проигрывания Инфо: картинка + текст

// const playBtn = el("button.btn.audio__track-play", { type: "button" }) as HTMLButtonElement;

// this.imgEl = el("img.audio__track-cover", {
//   src: getTrackImage(this._track),
//   alt: this._track.title,
// }) as HTMLImageElement;

// this.imgEl.onerror = () => {
//   this._track.image_url = undefined;
//   this.imgEl.src = DEFAULT_IMAGE;
// };

// const playIcon = createIcon("icon-play", 32, 32, "audio__icon-play");

// playBtn.append(this.imgEl, playIcon);

//     // this.imgEl = el("img.audio__track-cover", {
//     //   src: getTrackImage(this._track),
//     //   alt: this._track.title,
//     // }) as HTMLImageElement;

//     // this.imgEl.onerror = () => {
//     //   this._track.image_url = undefined; // пометили, что ссылки нет
//     //   this.imgEl.src = DEFAULT_IMAGE;
//     // };

//     this.titleEl = el("div.audio__track-title", this._track.title);
//     this.artistEl = el("div.audio__track-artist", this._track.artist);
//     const textWrap = el("div.audio__track-text", this.titleEl, this.artistEl);
//     const tdInfo = el("td.audio__track-info", playBtn, textWrap);
//     // const tdInfo = el("td.audio__track-info", this.imgEl, textWrap);

//     // Альбом
//     this.albumEl = el(
//       "td.audio__track-album",
//       this._track.album || this._track.title || this._track.artist
//     );

//     // Дата

//     this.dateEl = el("td.audio__track-date", this.timeAgo(this._track.created_at));

//     // Действия

//     this.favBtn = el(
//       "button.btn.btn__favorite",
//       createIcon("icon-heart", 20, 20, "icon-heart")
//     ) as HTMLButtonElement;
//     this.favBtn.addEventListener("click", () => this.toggleFavorite());
//     // если трек изначально в избранном — подсветим кнопку
// if (this._track.is_favorite) {
//   this.isFavorite = true;
// }

//     this.durationEl = el(
//   "span.audio__track-duration",
//   this.formatDuration(this._track.duration)
// );
//     this.linkEl = el(
//       "a.audio__track-link",
//       { href: this._track.track_url },
//       "…"
//     ) as HTMLAnchorElement;

//     const tdActions = el(
//       "td.audio__track-actions",
//       this.favBtn,
//       this.durationEl,
//       this.linkEl
//     );

//     // Собираем строку
//     this.row = el(
//       "tr.audio__track-row",
//       this.tdId,
//       tdInfo,
//       this.albumEl,
//       this.dateEl,
//       tdActions
//     ) as HTMLTableRowElement;

//     // навешиваем обработчик на кнопку с картинкой а не на весь ряд
// playBtn.addEventListener("click", (e) => {
//   e.stopPropagation(); // чтобы клик не всплывал на tr
//   if (this._onPlay) {
//     this._onPlay(this._track.id);
//   }

//    // снимаем класс "playing" у всех других строк (если нужен только один активный трек)
//     document.querySelectorAll(".audio__track-row.playing").forEach(r => r.classList.remove("playing"));

//     // добавляем класс "playing" текущей строке
//     this.row.classList.add("playing");
// });

// //    this.row.addEventListener("click", (e) => {
// //   // если кликнули на кнопку избранного — ничего не делаем
// //   if ((e.target as HTMLElement).closest(".btn__favorite")) return;

// //   if (this._onPlay) {
// //     this._onPlay(this._track.id);
// //   }
// // });
//     return this.row;
//   }

//   // ==== Геттеры / сеттеры ====

//   get title() {
//     return this._track.title;
//   }
//   set title(val: string) {
//     this._track.title = val;
//     if (this.titleEl) this.titleEl.textContent = val;
//     if (this.imgEl) this.imgEl.alt = val;
//   }

//   get artist() {
//     return this._track.artist;
//   }
//   set artist(val: string) {
//     this._track.artist = val;
//     if (this.artistEl) this.artistEl.textContent = val;
//   }

//   get album() {
//     return this._track.album;
//   }
//   set album(val: string | undefined) {
//     this._track.album = val;
//     if (this.albumEl) {
//       this.albumEl.textContent = val || this._track.title || this._track.artist;
//     }
//   }

//   get image_url(): string {
//     return getTrackImage(this._track);
//   }

//   set image_url(val: string) {
//     this._track.image_url = val || undefined;
//     if (this.imgEl) {
//       this.imgEl.src = getTrackImage(this._track);
//     }
//   }

//   get created_at() {
//     return this._track.created_at;
//   }
//   set created_at(val: string) {
//     this._track.created_at = val;
//     if (this.dateEl) this.dateEl.textContent = this.timeAgo(val);
//   }

// get duration(): number {
//   // возвращаем как есть (число, напр. 9.36)
//   return this._track.duration;
// }

// set duration(val: number) {
//   // обновляем в объекте
//   this._track.duration = val;

//   // обновляем DOM — но уже в формате mm:ss
//   if (this.durationEl) {
//     this.durationEl.textContent = this.formatDuration(val);
//   }
// }

// get duration_str(): string {
//   // строковое представление, всегда форматированное
//   return this.formatDuration(this._track.duration);
// }

//   get isFavorite() {
//     return this._isFavorite;
//   }
//   set isFavorite(val: boolean) {
//     this._isFavorite = val;
//     if (this.favBtn) {
//       this.favBtn.classList.toggle("active", val);
//     }
//   }

//   // ==== Методы ====

// private toggleFavorite() {
//   this.isFavorite = !this._isFavorite;

//   const token = localStorage.getItem("token");
//   if (!token) {
//     console.error("Нет токена, пользователь не авторизован");
//     return;
//   }

//   if (this._isFavorite) {
//     // Добавляем в избранное
//     addToFavorites(this._track.id);

//   } else {
//     // Удаляем из избранного
//     removeFromFavorites(this._track.id);
//   }

//   // Вызов коллбэка для внешней логики, если он есть
//   if (this._onFavoriteToggle) {
//     this._onFavoriteToggle(this._track.id, this._isFavorite);
//   }
// }

//   private timeAgo(dateStr?: string): string {
//     if (!dateStr) return "—"; // заглушка
//     const now = new Date();
//     const date = new Date(dateStr);
//     if (isNaN(date.getTime())) return "—"; // некорректная дата

//     const diffMs = now.getTime() - date.getTime();
//     const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
//     if (diffDays === 0) return "Сегодня";
//     if (diffDays === 1) return "Вчера";
//     return `${diffDays} дней назад`;
//   }

// private formatDuration(minutesFloat?: number): string {
//   if (minutesFloat === undefined || minutesFloat === null) return "—";

//   const totalSeconds = Math.round(minutesFloat * 60);
//   const m = Math.floor(totalSeconds / 60);
//   const s = totalSeconds % 60;

//   return `${m}:${s.toString().padStart(2, "0")}`;
// }

// }
