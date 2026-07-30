export default class AudioPlayer {
  private audio = new Audio();
  private currentSrc = "";

  // event callbacks (single subscriber model)
  private timeUpdateCb?: (t: number) => void;
  private loadedCb?: (d: number) => void;
  private playCb?: () => void;
  private pauseCb?: () => void;
  private endedCb?: () => void;

  constructor() {
    this.bindAudio();
  }

  // CORE API

  load(src: string) {
    if (this.currentSrc === src) return;

    this.currentSrc = src;
    this.audio.src = src;
  }

  play() {
    void this.audio.play();
  }

  pause() {
    this.audio.pause();
  }

  stop() {
    this.audio.pause();
    this.audio.currentTime = 0;
  }

  setTime(time: number) {
    // защита от NaN / out of range
    if (!isFinite(time)) return;

    this.audio.currentTime = time;
  }

  setVolume(volume: number) {
    this.audio.volume = Math.min(1, Math.max(0, volume));
  }

  getTime() {
    return this.audio.currentTime;
  }

  getSrc() {
    return this.currentSrc;
  }

  isPaused() {
    return this.audio.paused;
  }

  // EVENTS API (controller layer)

  onTimeUpdate(cb: (t: number) => void) {
    this.timeUpdateCb = cb;
  }

  onLoaded(cb: (d: number) => void) {
    this.loadedCb = cb;
  }

  onPlay(cb: () => void) {
    this.playCb = cb;
  }

  onPause(cb: () => void) {
    this.pauseCb = cb;
  }

  onEnded(cb: () => void) {
    this.endedCb = cb;
  }

  // INTERNAL AUDIO BINDING

  private bindAudio() {
    this.audio.addEventListener("timeupdate", this.handleTimeUpdate);
    this.audio.addEventListener("loadedmetadata", this.handleLoaded);
    this.audio.addEventListener("play", this.handlePlay);
    this.audio.addEventListener("pause", this.handlePause);
    this.audio.addEventListener("ended", this.handleEnded);
  }

  // HANDLERS (stable refs)

  private handleTimeUpdate = () => {
    this.timeUpdateCb?.(this.audio.currentTime);
  };

  private handleLoaded = () => {
    this.loadedCb?.(this.audio.duration);
  };

  private handlePlay = () => {
    this.playCb?.();
  };

  private handlePause = () => {
    this.pauseCb?.();
  };

  private handleEnded = () => {
    this.endedCb?.();
  };

  // CLEANUP (optional but important for SPA)

  destroy() {
    this.audio.pause();

    this.audio.removeEventListener("timeupdate", this.handleTimeUpdate);
    this.audio.removeEventListener("loadedmetadata", this.handleLoaded);
    this.audio.removeEventListener("play", this.handlePlay);
    this.audio.removeEventListener("pause", this.handlePause);
    this.audio.removeEventListener("ended", this.handleEnded);
  }
}