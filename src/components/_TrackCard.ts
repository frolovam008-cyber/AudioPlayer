import { el } from "redom";
import type { Track } from "../types/Track";
import createIcon from "../helpers/createIcon";
import {
  getTrackImage,
  DEFAULT_IMAGE,
} from "../components/tracksRender/getTrackImageAudio";

export default class TrackCard {
  private element!: HTMLElement;

  private imgEl!: HTMLImageElement;
  private titleEl!: HTMLElement;
  private artistEl!: HTMLElement;

  private favBtn!: HTMLButtonElement;
  private playBtn!: HTMLButtonElement;

  onPlay?: (id: number) => void;
  onFavorite?: (id: number) => void;

  constructor(private track: Track) {}

  // ---------- PUBLIC API ----------

  getElement() {
    if (this.element) return this.element;

    this.render();
    this.bindEvents();

    return this.element;
  }

  setTrack(track: Track) {
    this.track = track;
    this.renderTrack();
  }

  update(params: {
    isPlaying: boolean;
    currentId: number | null;
    favorites: Set<number>;
  }) {
    const isCurrent = params.currentId === this.track.id;
    const isActive = isCurrent && params.isPlaying;
    const isFav = params.favorites.has(this.track.id);

    this.renderPlayState(isActive);
    this.renderFavorite(isFav);
  }

  // ---------- RENDER ----------

  private render() {
    this.imgEl = el("img.audio-card__cover", {
      src: getTrackImage(this.track),
      alt: this.track.title,
    }) as HTMLImageElement;

    this.imgEl.onerror = () => {
      this.imgEl.src = DEFAULT_IMAGE;
    };

    this.titleEl = el("div.audio-card__title", this.track.title);
    this.artistEl = el("div.audio-card__artist", this.track.artist);

    this.favBtn = el(
      "button.audio-card__fav-btn",
      createIcon("icon-heart", 22, 22, "audio-card__fav-icon")
    ) as HTMLButtonElement;

    this.playBtn = el(
      "button.audio-card__play-btn",
      createIcon("icon-play", 24, 24, "audio-card__play-icon")
    ) as HTMLButtonElement;

    const info = el("div.audio-card__info", this.titleEl, this.artistEl);
    const actions = el("div.audio-card__actions", this.playBtn, this.favBtn);

    this.element = el(
      "div.audio-card.audio-card--show",
      this.imgEl,
      info,
      actions
    );
  }

  // ---------- EVENTS ----------

  private bindEvents() {
    this.playBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.onPlay?.(this.track.id);
    });

    this.favBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.onFavorite?.(this.track.id);
    });
  }

  // ---------- TRACK UPDATE (смена трека) ----------

  private renderTrack() {
    this.imgEl.src = getTrackImage(this.track);
    this.titleEl.textContent = this.track.title;
    this.artistEl.textContent = this.track.artist;
  }

  // ---------- UI STATE ----------

  private renderPlayState(isActive: boolean) {
    this.playBtn.innerHTML = "";

    this.playBtn.append(
      createIcon(
        isActive ? "icon-pause" : "icon-play",
        24,
        24,
        "audio-card__play-icon"
      )
    );
  }

  private renderFavorite(isFav: boolean) {
    this.favBtn.classList.toggle("active", isFav);
  }
}