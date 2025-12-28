import { el } from "redom";
import type { Track } from "../types/Track";
import createIcon from "./createIcon";
import { getTrackImage, DEFAULT_IMAGE } from "./getTrackImageAudio";
import addToFavorites from "../api/addToFavorites";
import removeFromFavorites from "../api/removeFromFavorites";
import player from "../components/_AudioPlayer";
import {trackCardContainer} from "../pages/HomePage"

export default class TrackCard {
  private track: Track;
  private element!: HTMLElement;
  private favBtn!: HTMLButtonElement;
  private unsubscribePlayer?: () => void;

  constructor(track: Track) {
    this.track = track;
  }

  createElement() {
    if (this.element) return this.element;

    const card = el("div.audio-card.audio-card--show");

    const cover = el("img.audio-card__cover", {
      src: getTrackImage(this.track),
      alt: this.track.title,
    }) as HTMLImageElement;
    cover.onerror = () => (cover.src = DEFAULT_IMAGE);

    const title = el("div.audio-card__title", this.track.title);
    const artist = el("div.audio-card__artist", this.track.artist);

    this.favBtn = el(
      "button.audio-card__fav-btn",
      createIcon("icon-heart", 22, 22, "audio-card__fav-icon")
    ) as HTMLButtonElement;

    if (this.track.is_favorite) {
      this.favBtn.classList.add("active");
    }
    this.favBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.toggleFavorite();
    });

    // play/pause button (uses global player)
    const playBtn = el(
      "button.audio-card__play-btn",
      createIcon("icon-play", 24, 24, "audio-card__play-icon")
    ) as HTMLButtonElement;

    playBtn.addEventListener("click", () => {
      if (player.isPlaying(this.track.id)) {
        player.pause();
      } else {
        player.playTrackById(this.track.id);
      }
    });

    // sync play icon with player
    this.unsubscribePlayer = player.onStateChange((id, isPlaying) => {
      playBtn.innerHTML = "";
      if (id === this.track.id && isPlaying) {
        playBtn.append(createIcon("icon-pause", 24, 24, "audio-card__play-icon"));
      } else {
        playBtn.append(createIcon("icon-play", 24, 24, "audio-card__play-icon"));
      }
    });

    const info = el("div.audio-card__info", title, artist);
    const actions = el("div.audio-card__actions", playBtn, this.favBtn);

    card.append(cover, info, actions);

    this.element = card;
    return card;
  }

  mountToTrackCardContainer() {
     if (!trackCardContainer) {
      console.error("Не найден контейнер trackCardContainer");
      return;
    }

    // Если в aside был предыдущий card — попытка удалить подписку не возможна тут,
    // потому что предыдущ card был другой экземпляр; лучше, чтобы тот экземпляр
    // отписался сам при удалении. Мы просто очищаем содержимое и добавляем новый.
    trackCardContainer.innerHTML = "";
    trackCardContainer.append(this.createElement());
  }

  private async toggleFavorite() {
    const token = localStorage.getItem("token");
    if (!token) {
      console.error("Пользователь не авторизован");
      return;
    }

    if (this.favBtn.classList.contains("active")) {
      const res = await removeFromFavorites(this.track.id);
      if (res) {
        this.favBtn.classList.remove("active");
        this.track.is_favorite = false;
      }
    } else {
      const res = await addToFavorites(this.track.id);
      if (res) {
        this.favBtn.classList.add("active");
        this.track.is_favorite = true;
      }
    }
  }
}



// import { el } from "redom";
// import type { Track } from "../types/Track";
// import createIcon from "./createIcon";
// import { getTrackImage, DEFAULT_IMAGE } from "./getTrackImageAudio";
// import addToFavorites from "../api/addToFavorites";
// import removeFromFavorites from "../api/removeFromFavorites";

// export default class TrackCard {
//   private track: Track;
//   private element!: HTMLElement;
//   private favBtn!: HTMLButtonElement;
//   private audioEl!: HTMLAudioElement;

//   constructor(track: Track) {
//     this.track = track;
//   }

//   createElement() {
//     if (this.element) return this.element;

//     const card = el("div.audio-card audio-card--show");

//     // обложка
//     const cover = el("img.audio-card__cover", {
//       src: getTrackImage(this.track),
//       alt: this.track.title,
//     }) as HTMLImageElement;
//     cover.onerror = () => (cover.src = DEFAULT_IMAGE);

//     // текст
//     const title = el("div.audio-card__title", this.track.title);
//     const artist = el("div.audio-card__artist", this.track.artist);

//     // аудио-плеер
//     this.audioEl = el("audio.audio-card__player", {
//       controls: true,
//     }) as HTMLAudioElement;
//     this.audioEl.src = `data:audio/mp3;base64,${this.track.encoded_audio}`;

//     // кнопка избранное
//     this.favBtn = el(
//       "button.audio-card__fav-btn",
//       createIcon("icon-heart", 22, 22, "audio-card__fav-icon")
//     ) as HTMLButtonElement;

//     if (this.track.is_favorite) {
//       this.favBtn.classList.add("active");
//     }

//     this.favBtn.addEventListener("click", (e) => {
//       e.stopPropagation();
//       this.toggleFavorite();
//     });

//     // кнопка play/pause (отдельная, не внутри audio)
//     const playBtn = el(
//       "button.audio-card__play-btn",
//       createIcon("icon-play", 24, 24, "audio-card__play-icon")
//     ) as HTMLButtonElement;

//     playBtn.addEventListener("click", () => {
//       if (this.audioEl.paused) {
//         this.audioEl.play();
//         playBtn.innerHTML = "";
//         playBtn.append(createIcon("icon-pause", 24, 24, "audio-card__play-icon"));
//       } else {
//         this.audioEl.pause();
//         playBtn.innerHTML = "";
//         playBtn.append(createIcon("icon-play", 24, 24, "audio-card__play-icon"));
//       }
//     });

//     // собираем карточку
//     const info = el("div.audio-card__info", title, artist);

//     const actions = el("div.audio-card__actions", playBtn, this.favBtn);

//     card.append(cover, info, actions, this.audioEl);

//     this.element = card;
//     return card;
//   }

//   mountToAside() {
//     const aside = document.querySelector(".audio__aside");
//     if (!aside) {
//       console.error("Не найден контейнер .audio__aside");
//       return;
//     }

//     // очищаем предыдущее содержимое
//     aside.innerHTML = "";

//     aside.append(this.createElement());
//   }

//   // --- избранное ---
//   private async toggleFavorite() {
//     const token = localStorage.getItem("token");
//     if (!token) {
//       console.error("Пользователь не авторизован");
//       return;
//     }

//     if (this.favBtn.classList.contains("active")) {
//       const res = await removeFromFavorites(this.track.id);
//       if (res) {
//         this.favBtn.classList.remove("active");
//         this.track.is_favorite = false;
//       }
//     } else {
//       const res = await addToFavorites(this.track.id);
//       if (res) {
//         this.favBtn.classList.add("active");
//         this.track.is_favorite = true;
//       }
//     }
//   }
// }
