import { el, mount } from "redom";
import type { Track } from "../types/Track";
import { getTrackAudio, DEFAULT_AUDIO } from "./getTrackImageAudio";

export class AudioPlayer {
  private tracks: Track[] = [];
  private currentIndex = 0;
  private audio: HTMLAudioElement;

  private container: HTMLElement;
  private playBtn: HTMLButtonElement;
  private prevBtn: HTMLButtonElement;
  private nextBtn: HTMLButtonElement;
  private favBtn: HTMLButtonElement;
  private progressBar: HTMLInputElement;
  private currentTimeEl: HTMLElement;
  private durationEl: HTMLElement;
  private rewindBtn: HTMLButtonElement;
  private forwardBtn: HTMLButtonElement;
  private waveContainer: HTMLElement;
  private waves: HTMLElement[];

  // listeners for external UI sync: (id | null, isPlaying) => void
  private listeners: ((id: number | null, isPlaying: boolean) => void)[] = [];

  public toggleTrackById(id: number) {
    const index = this.tracks.findIndex((t) => t.id === id);
    if (index === -1) return;

    if (index === this.currentIndex) {
      if (this.audio.paused) {
        this.audio.play().catch((err) => console.error(err));
      } else {
        this.audio.pause();
      }
    } else {
      this.loadTrack(index);
      this.audio.play().catch((err) => console.error(err));
    }

    this.emitState();
  }

  public getCurrentTrackId() {
  return this.tracks[this.currentIndex]?.id ?? null;
}


  constructor(tracks: Track[] = []) {
    this.tracks = tracks;
    this.audio = new Audio();
    this.container = el(".player");

    this.playBtn = el("button.player__btn", "▶") as HTMLButtonElement;
    this.prevBtn = el("button.player__btn", "⏮") as HTMLButtonElement;
    this.nextBtn = el("button.player__btn", "⏭") as HTMLButtonElement;
    this.favBtn = el("button.player__btn", "★") as HTMLButtonElement;
    this.rewindBtn = el("button.player__btn", "10⏮") as HTMLButtonElement;
    this.forwardBtn = el("button.player__btn", "⏭10") as HTMLButtonElement;

    this.progressBar = el("input.player__progress", {
      type: "range",
      min: 0,
      max: 100,
      value: 0,
    }) as HTMLInputElement;

    this.currentTimeEl = el("span.player__time", "0:00");
    this.durationEl = el("span.player__time", "0:00");

    this.waveContainer = el(".player__wave");
    mount(this.container, this.waveContainer);

    this.waves = [];
    for (let i = 0; i < 5; i++) {
      const wave = el(".wave") as HTMLElement;
      mount(this.waveContainer, wave);
      this.waves.push(wave);
    }
    this.waveContainer.style.display = "none";

    // handlers
    this.playBtn.addEventListener("click", () => this.togglePlay());
    this.prevBtn.addEventListener("click", () => this.prevTrack());
    this.nextBtn.addEventListener("click", () => this.nextTrack());
    this.progressBar.addEventListener("input", () => this.seek());
    this.rewindBtn.addEventListener("click", () => this.seekRelative(-10));
    this.forwardBtn.addEventListener("click", () => this.seekRelative(10));
    document.addEventListener("keydown", (e) => this.handleKeydown(e));
    this.progressBar.addEventListener("wheel", (e) => this.handleWheel(e));

    this.audio.addEventListener("timeupdate", () => this.updateProgress());
    this.audio.addEventListener("ended", () => {
      this.emitState(); // ensure listeners see that playback ended
      this.nextTrack();
    });
    this.audio.addEventListener("play", () => this.emitState());
    this.audio.addEventListener("pause", () => this.emitState());

    mount(
      this.container,
      el(".player__controls", [
        this.prevBtn,
        this.rewindBtn,
        this.playBtn,
        this.forwardBtn,
        this.nextBtn,
        this.favBtn,
      ])
    );
    mount(
      this.container,
      el(".player__timeline", [
        this.currentTimeEl,
        this.progressBar,
        this.durationEl,
      ])
    );

    if (this.tracks.length > 0) {
      this.loadTrack(this.currentIndex);
    }
  }

  // ---------- Public API for other components ----------
  public setTracks(tracks: Track[]) {
    this.tracks = tracks;
    this.currentIndex = 0;
    if (tracks.length > 0) this.loadTrack(0);
    else {
      this.audio.src = "";
      this.emitState();
    }
  }

  /**
   * Play track by id. If it's already the current one and paused -> resume.
   */
  public playTrackById(id: number) {
    const index = this.tracks.findIndex((t) => t.id === id);
    if (index === -1) return;

    if (index !== this.currentIndex) {
      this.loadTrack(index);
    }
    // play (if already playing, this is a no-op)
    this.audio.play().catch((err) => {
      console.error("Audio play failed:", err);
    });
    this.emitState();
  }

  public pauseTrackById(id: number) {
    if (this.tracks[this.currentIndex]?.id === id && !this.audio.paused) {
      this.audio.pause();
      this.emitState();
    }
  }

  public pause() {
    this.audio.pause();
    this.emitState();
  }

  public isPlaying(id: number) {
    const currentId = this.tracks[this.currentIndex]?.id ?? null;
    return currentId === id && !!this.audio && !this.audio.paused;
  }

  /**
   * Subscribe to state changes. Returns unsubscribe function.
   * cb receives (currentTrackId | null, isPlaying)
   */
  public onStateChange(cb: (id: number | null, isPlaying: boolean) => void) {
    this.listeners.push(cb);
    // call immediately with current state so subscriber initializes correctly
    try {
      const id = this.tracks[this.currentIndex]?.id ?? null;
      const isPlaying = !!this.audio && !this.audio.paused;
      cb(id, isPlaying);
    } catch (err) {
      console.error("onStateChange initial call error:", err);
    }
    return () => {
      const idx = this.listeners.indexOf(cb);
      if (idx !== -1) this.listeners.splice(idx, 1);
    };
  }

  // ---------- Internal helpers ----------
  private emitState() {
    const id = this.tracks[this.currentIndex]?.id ?? null;
    const isPlaying = !!this.audio && !this.audio.paused;
    for (const cb of [...this.listeners]) {
      try {
        cb(id, isPlaying);
      } catch (err) {
        console.error("AudioPlayer listener error:", err);
      }
    }

    // update player's own UI (play button / wave)
    if (isPlaying) {
      this.playBtn.textContent = "⏸";
      this.startWave();
    } else {
      this.playBtn.textContent = "▶";
      this.stopWave();
    }
  }

  private loadTrack(index: number) {
    this.currentIndex = index;
    const track = this.tracks[index];
    if (!track) {
      this.audio.src = "";
      this.durationEl.textContent = "0:00";
      this.emitState();
      return;
    }

    this.audio.src = getTrackAudio(track);
    this.audio.load();

    this.audio.onerror = () => {
      if (this.audio.src !== DEFAULT_AUDIO) {
        console.warn(`Аудио не загрузилось: ${this.audio.src}, ставим дефолт`);
        this.audio.src = DEFAULT_AUDIO;
        this.audio.load();
      } else {
        console.error("Даже дефолтный трек не удалось загрузить!");
      }
    };

    this.audio.onloadedmetadata = () => {
      this.durationEl.textContent = this.formatTime(this.audio.duration);
      this.emitState();
    };
  }

  private seekRelative(seconds: number) {
    if (!this.audio.duration) return;
    let newTime = this.audio.currentTime + seconds;
    if (newTime < 0) newTime = 0;
    if (newTime > this.audio.duration) newTime = this.audio.duration;
    this.audio.currentTime = newTime;
  }

  private handleKeydown(e: KeyboardEvent) {
    switch (e.key) {
      case "ArrowLeft":
        this.seekRelative(-10);
        break;
      case "ArrowRight":
        this.seekRelative(10);
        break;
    }
  }

  private handleWheel(e: WheelEvent) {
    e.preventDefault();
    const step = 5;
    if (e.deltaY < 0) {
      this.seekRelative(step);
    } else {
      this.seekRelative(-step);
    }
  }

  private togglePlay() {
    if (this.audio.paused) {
      this.audio.play().catch((err) => console.error("play error", err));
    } else {
      this.audio.pause();
    }
    // emitState handled via audio's play/pause events
  }

  private seek() {
    if (!this.audio.duration) return;
    const percent = parseFloat(this.progressBar.value);
    this.audio.currentTime = (percent / 100) * this.audio.duration;
  }

  private updateProgress() {
    if (!this.audio.duration || isNaN(this.audio.duration)) return;
    const percent = (this.audio.currentTime / this.audio.duration) * 100;
    this.progressBar.value = String(percent);
    this.currentTimeEl.textContent = this.formatTime(this.audio.currentTime);
  }

  private nextTrack() {
    if (this.tracks.length === 0) return;
    const next = (this.currentIndex + 1) % this.tracks.length;
    this.loadTrack(next);
    this.audio.play().catch((err) => console.error("play error", err));
  }

  private prevTrack() {
    if (this.tracks.length === 0) return;
    const prev =
      (this.currentIndex - 1 + this.tracks.length) % this.tracks.length;
    this.loadTrack(prev);
    this.audio.play().catch((err) => console.error("play error", err));
  }

  private formatTime(seconds: number) {
    if (!isFinite(seconds) || isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  }

  // wave helpers
  private startWave() {
    this.waveContainer.style.display = "block";
  }
  private stopWave() {
    this.waveContainer.style.display = "none";
  }

  // mount
  public mount(target: Element) {
    mount(target, this.container);
  }
}

const player = new AudioPlayer();
export default player;

// import { el, mount } from "redom";
// import type { Track } from "../types/Track";
// import { getTrackAudio, DEFAULT_AUDIO } from "./getTrackImageAudio";

// export class AudioPlayer {
//   private tracks: Track[] = []; // массив всех треков
//   private currentIndex = 0; // индекс текущего трека
//   private audio: HTMLAudioElement; // сам HTML5 <audio>

//   private container: HTMLElement; // главный контейнер плеера
//   private playBtn: HTMLButtonElement;
//   private prevBtn: HTMLButtonElement;
//   private nextBtn: HTMLButtonElement;
//   private favBtn: HTMLButtonElement;
//   private progressBar: HTMLInputElement; // бегунок
//   private currentTimeEl: HTMLElement; // текущее время
//   private durationEl: HTMLElement; // длительность
//   private rewindBtn: HTMLButtonElement; // -10 секунд
//   private forwardBtn: HTMLButtonElement; // +10 секунд
//   private waveContainer: HTMLElement;
//   private waves: HTMLElement[];
//   private startWave() {
//   this.waveContainer.style.display = "block";
// }

// private stopWave() {
//   this.waveContainer.style.display = "none";
// }

//   constructor(tracks: Track[] = []) {
//     this.tracks = tracks;

//     // создаём DOM-элементы
//     this.audio = new Audio();
//     this.container = el(".player");

//     this.playBtn = el("button.player__btn", "▶") as HTMLButtonElement;
//     this.prevBtn = el("button.player__btn", "⏮") as HTMLButtonElement;
//     this.nextBtn = el("button.player__btn", "⏭") as HTMLButtonElement;
//     this.favBtn = el("button.player__btn", "★") as HTMLButtonElement;
//     this.rewindBtn = el("button.player__btn", "10⏮") as HTMLButtonElement;
//     this.forwardBtn = el("button.player__btn", "⏭10") as HTMLButtonElement;

//     this.progressBar = el("input.player__progress", {
//       type: "range",
//       min: 0,
//       max: 100,
//       value: 0,
//     }) as HTMLInputElement;

//     this.currentTimeEl = el("span.player__time", "0:00");
//     this.durationEl = el("span.player__time", "0:00");

//     this.waveContainer = el(".player__wave");
//     mount(this.container, this.waveContainer);

//     // создаём 5 колец
//     this.waves = [];
//     for (let i = 0; i < 5; i++) {
//       const wave = el(".wave") as HTMLElement;
//       mount(this.waveContainer, wave);
//       this.waves.push(wave);
//     }
//     this.waveContainer.style.display = "none"; // скрываем по умолчанию

//     // вешаем обработчики
//     this.playBtn.addEventListener("click", () => this.togglePlay());
//     this.prevBtn.addEventListener("click", () => this.prevTrack());
//     this.nextBtn.addEventListener("click", () => this.nextTrack());
//     this.progressBar.addEventListener("input", () => this.seek());
//     this.rewindBtn.addEventListener("click", () => this.seekRelative(-10));
//     this.forwardBtn.addEventListener("click", () => this.seekRelative(10));
//     // клавиатура + колесо мыши
//     document.addEventListener("keydown", (e) => this.handleKeydown(e));
//     this.progressBar.addEventListener("wheel", (e) => this.handleWheel(e));

//     // обновление прогресса при проигрывании
//     this.audio.addEventListener("timeupdate", () => this.updateProgress());
//     this.audio.addEventListener("ended", () => this.nextTrack());

//     // собираем всё в контейнер
//     mount(
//       this.container,
//       el(".player__controls", [
//         this.prevBtn,
//         this.rewindBtn, // ⏪10
//         this.playBtn,
//         this.forwardBtn, // 10⏩
//         this.nextBtn,
//         this.favBtn,
//       ])
//     );
//     mount(
//       this.container,
//       el(".player__timeline", [
//         this.currentTimeEl,
//         this.progressBar,
//         this.durationEl,
//       ])
//     );

//     // загружаем первый трек
//     if (this.tracks.length > 0) {
//       this.loadTrack(this.currentIndex);
//     }
//   }

//   // загрузка трека по индексу
//   private loadTrack(index: number) {
//     this.currentIndex = index;
//     const track = this.tracks[index];
//     if (!track) return;

//     this.audio.src = getTrackAudio(track);
//     this.audio.load();

//     // если файл битый или не загрузился → ставим дефолт
//     // this.audio.onerror = () => {
//     //   this.audio.src = getTrackAudio(track);
//     //   this.audio.load();
//     // };

//     this.audio.onerror = () => {
//       if (this.audio.src !== DEFAULT_AUDIO) {
//         console.warn(`Аудио не загрузилось: ${this.audio.src}, ставим дефолт`);
//         this.audio.src = DEFAULT_AUDIO;
//         this.audio.load();
//       } else {
//         console.error("Даже дефолтный трек не удалось загрузить!");
//       }
//     };

//     this.audio.onloadedmetadata = () => {
//       this.durationEl.textContent = this.formatTime(this.audio.duration);
//     };
//   }
//   // универсальный метод для перемотки
//   private seekRelative(seconds: number) {
//     let newTime = this.audio.currentTime + seconds;
//     if (newTime < 0) newTime = 0;
//     if (newTime > this.audio.duration) newTime = this.audio.duration;
//     this.audio.currentTime = newTime;
//   }

//   private handleKeydown(e: KeyboardEvent) {
//     switch (e.key) {
//       case "ArrowLeft":
//         this.seekRelative(-10);
//         break;
//       case "ArrowRight":
//         this.seekRelative(10);
//         break;
//     }
//   }

//   private handleWheel(e: WheelEvent) {
//     e.preventDefault();
//     const step = 5;
//     if (e.deltaY < 0) {
//       this.seekRelative(step);
//     } else {
//       this.seekRelative(-step);
//     }
//   }

//   // кнопка play/pause
//   private togglePlay() {
//     if (this.audio.paused) {
//       this.audio.play();
//       this.playBtn.textContent = "⏸"; // заменить иконку
//       this.startWave();
//     } else {
//       this.audio.pause();
//       this.playBtn.textContent = "▶";
//       this.stopWave();
//     }
//   }

//   // перемотка по бегунку
//   private seek() {
//     const percent = parseFloat(this.progressBar.value);
//     this.audio.currentTime = (percent / 100) * this.audio.duration;
//   }

//   // обновление прогресс-бара
//   private updateProgress() {
//     const percent = (this.audio.currentTime / this.audio.duration) * 100;
//     this.progressBar.value = String(percent);
//     this.currentTimeEl.textContent = this.formatTime(this.audio.currentTime);
//   }

//   // следующий трек
//   private nextTrack() {
//     const next = (this.currentIndex + 1) % this.tracks.length;
//     this.loadTrack(next);
//     this.audio.play();
//   }

//   // предыдущий трек
//   private prevTrack() {
//     const prev =
//       (this.currentIndex - 1 + this.tracks.length) % this.tracks.length;
//     this.loadTrack(prev);
//     this.audio.play();
//   }

//   // форматирование времени
//   private formatTime(seconds: number) {
//     const mins = Math.floor(seconds / 60);
//     const secs = Math.floor(seconds % 60);
//     return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
//   }

//   // монтирование в DOM
//   public mount(target: Element) {
//     mount(target, this.container);
//   }
//   // метод для загрузки треков
//   public setTracks(tracks: Track[]) {
//     this.tracks = tracks;
//     // сразу загрузить первый трек
//     if (tracks.length > 0) {
//       this.loadTrack(0);
//     }
//   }

//   // метод для клика по треку
//   public playTrackById(id: number) {
//     const index = this.tracks.findIndex((t) => t.id === id);
//     if (index !== -1) {
//       this.loadTrack(index);
//       this.audio.play();
//     }
//   }
// }

// const player = new AudioPlayer();
// export default player;
