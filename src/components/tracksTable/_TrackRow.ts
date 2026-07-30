import { el } from "redom";
import type { Track } from "../../types/Track";
import createIcon from "../../helpers/createIcon";
import {
  getTrackImage,
  DEFAULT_IMAGE,
} from "../tracksRender/getTrackImageAudio";

export default class TrackRow {
  private row!: HTMLTableRowElement;

  private playBtn!: HTMLButtonElement;
  private favBtn!: HTMLButtonElement;
  private crossBtn!: HTMLButtonElement;
  private iconWrapper!: HTMLSpanElement;

  constructor(private track: Track) {}

  onPlay?: (id: number) => void;
  onFav?: (id: number) => void;

  // ---------- PUBLIC ----------

  getElement() {
    if (this.row) return this.row;

    this.render();
    this.bindEvents();

    return this.row;
  }

  destroy() {
    this.row.remove();
  }

  // ---------- RENDER ----------

  private render() {
    const tdId = el("td", this.track.id.toString());

    const imgEl = el("img.audio__track-cover", {
      src: getTrackImage(this.track),
      alt: this.track.title,
    }) as HTMLImageElement;

    imgEl.onerror = () => (imgEl.src = DEFAULT_IMAGE);

    this.iconWrapper = el("span.audio__icon-wrapper");

    this.playBtn = el(
      "button.btn.audio__track-play",
      imgEl,
      this.iconWrapper
    ) as HTMLButtonElement;

    const titleEl = el("div.audio__track-title", this.track.title);
    const artistEl = el("div.audio__track-artist", this.track.artist);

    const tdInfo = el(
      "td.audio__track-info",
      this.playBtn,
      el("div.audio__track-text", titleEl, artistEl)
    );

    const tdAlbum = el(
      "td.audio__track-album",
      this.track.album || this.track.title
    );

    const tdDate = el(
      "td.audio__track-date",
      this.timeAgo(this.track.created_at)
    );

    this.favBtn = el(
      "button.btn.btn__favorite",
      createIcon("icon-heart", 20, 20, "icon-heart")
    ) as HTMLButtonElement;

    this.crossBtn = el(
      "button.btn.btn__remove",
      createIcon("icon-cross", 20, 20, "icon-cross")
    ) as HTMLButtonElement;

    const tdActions = el(
      "td.audio__track-actions",
      this.favBtn,
      this.crossBtn
    );

    this.row = el(
      "tr.audio__track-row",
      tdId,
      tdInfo,
      tdAlbum,
      tdDate,
      tdActions
    ) as HTMLTableRowElement;
  }

  // ---------- EVENTS ----------

  private bindEvents() {
    this.playBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.onPlay?.(this.track.id);
    });

    this.favBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.onFav?.(this.track.id);
    });

    this.crossBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.onFav?.(this.track.id);
    });
  }

  // ---------- UI STATE ----------

  updatePlayer(isActive: boolean) {
    this.iconWrapper.innerHTML = "";

    this.iconWrapper.append(
      createIcon(
        isActive ? "icon-pause" : "icon-play",
        32,
        32,
        "audio__icon-play"
      )
    );

    this.row.classList.toggle("playing", isActive);
  }

  updateFavorite(isFav: boolean) {
    this.favBtn.classList.toggle("active", isFav);
  }

  updateView(isFavView: boolean) {
    this.row.classList.toggle("isFav", isFavView);
  }

  // ---------- UTILS ----------

  private timeAgo(dateStr?: string): string {
    if (!dateStr) return "—";

    const now = new Date();
    const date = new Date(dateStr);

    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Сегодня";
    if (diffDays === 1) return "Вчера";

    return `${diffDays} дн. назад`;
  }
}


// import { el } from "redom";
// import type { Track } from "../../types/Track";
// import createIcon from "../../helpers/createIcon";
// import {
//   getTrackImage,
//   DEFAULT_IMAGE,
// } from "../tracksRender/getTrackImageAudio";

// import type { PlayerStore } from "../../types/types";
// import { FavoritesStore } from "../../store/_FavoritesStore";

// export default class TrackRow {
//   private row!: HTMLTableRowElement;

//   private playBtn!: HTMLButtonElement;
//   private favBtn!: HTMLButtonElement;
//   private iconWrapper!: HTMLSpanElement;

//   private unsubs: Array<() => void> = [];

//   constructor(
//     private track: Track,
//     private playerStore: PlayerStore,
//     private favoritesStore: FavoritesStore,
//     private onPlay?: (id: number) => void
//   ) {}

//   // PUBLIC

//   getElement() {
//     if (this.row) return this.row;

//     this.render();
//     this.bindEvents();
//     this.bindStores();

//     return this.row;
//   }

//   destroy() {
//     this.unsubs.forEach((fn) => fn());
//     this.unsubs = [];
//     this.row.remove();
//   }

//   // RENDER

//   private render() {
//     const tdId = el("td", this.track.id.toString());

//     const imgEl = el("img.audio__track-cover", {
//       src: getTrackImage(this.track),
//       alt: this.track.title,
//     }) as HTMLImageElement;

//     imgEl.onerror = () => (imgEl.src = DEFAULT_IMAGE);

//     this.iconWrapper = el("span.audio__icon-wrapper");

//     this.playBtn = el(
//       "button.btn.audio__track-play",
//       imgEl,
//       this.iconWrapper
//     ) as HTMLButtonElement;

//     const titleEl = el("div.audio__track-title", this.track.title);
//     const artistEl = el("div.audio__track-artist", this.track.artist);

//     const tdInfo = el(
//       "td.audio__track-info",
//       this.playBtn,
//       el("div.audio__track-text", titleEl, artistEl)
//     );

//     const tdAlbum = el(
//       "td.audio__track-album",
//       this.track.album || this.track.title
//     );

//     const tdDate = el(
//       "td.audio__track-date",
//       this.timeAgo(this.track.created_at)
//     );

//     this.favBtn = el(
//       "button.btn",
//       createIcon("icon-heart", 20, 20, "icon-heart")
//     ) as HTMLButtonElement;

//     const tdActions = el("td.audio__track-actions", this.favBtn);

//     this.row = el(
//       "tr.audio__track-row",
//       tdId,
//       tdInfo,
//       tdAlbum,
//       tdDate,
//       tdActions
//     ) as HTMLTableRowElement;
//   }

//   // EVENTS

//   private bindEvents() {
//     this.playBtn.addEventListener("click", (e) => {
//       e.stopPropagation();

//       const state = this.playerStore.getState?.();

//       if (state?.currentTrackId === this.track.id) {
//         this.playerStore.toggle?.();
//         console.log("TOGGLE CLICK");
//       } else {
//         this.playerStore.playById(this.track.id);
//       }

//       this.onPlay?.(this.track.id);
//     });

//     this.favBtn.addEventListener("click", () => {
//       this.favoritesStore.toggle(this.track.id);
//     });
//   }

//   // STORES

//   private bindStores() {
//     // FAVORITES
//     const unsubFav = this.favoritesStore.subscribe(() => {
//       this.updateFavorite();
//     });

//     this.subscribe(unsubFav);

//     // PLAYER
//     const unsubPlayer = this.playerStore.subscribe((state) => {
//       this.updatePlayer(state);
//     });

//     this.subscribe(unsubPlayer);

//     // initial state
//     this.updateFavorite();
//   }

//    // UI UPDATE
 
//   private updatePlayer(state: any) {
//     const isActive =
//       state.currentTrackId === this.track.id && state.isPlaying;

//     this.iconWrapper.innerHTML = "";

//     this.iconWrapper.append(
//       createIcon(
//         isActive ? "icon-pause" : "icon-play",
//         32,
//         32,
//         "audio__icon-play"
//       )
//     );

//     this.row.classList.toggle("playing", isActive);
//   }

//   private updateFavorite() {
//     const isFav = this.favoritesStore.has(this.track.id);
//     this.favBtn.classList.toggle("active", isFav);
//   }

//    // SUBS
 
//   private subscribe(unsub: () => void) {
//     this.unsubs.push(unsub);
//   }

//    // UTILS

//   private timeAgo(dateStr?: string): string {
//     if (!dateStr) return "—";

//     const now = new Date();
//     const date = new Date(dateStr);

//     const diffMs = now.getTime() - date.getTime();
//     const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

//     if (diffDays === 0) return "Сегодня";
//     if (diffDays === 1) return "Вчера";

//     return `${diffDays} дн. назад`;
//   }
// }

