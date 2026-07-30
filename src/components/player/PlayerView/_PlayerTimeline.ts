import { el } from "redom";

export default class PlayerTimeline {
  container: HTMLElement;
  progress: HTMLInputElement;
  currentTimeEl: HTMLElement;
  durationEl: HTMLElement;

  constructor() {
    this.progress = el("input.player__progress", {
      type: "range",
      min: 0,
      max: 100,
      value: 0,
      tabIndex: 0,
    }) as HTMLInputElement;

    this.currentTimeEl = el("span.player__current-time", "0:00");
    this.durationEl = el("span.player__duration", "0:00");

    this.container = el(".player__timeline", [
      this.currentTimeEl,
      this.progress,
      this.durationEl,
    ]);
  }

  // ===== EVENTS =====

  onSeek(cb: (value: number) => void) {
    this.progress.addEventListener("input", () => {
      cb(Number(this.progress.value));
    });
  }

   onSeekStart(cb: () => void) {
    this.progress.addEventListener("mousedown", cb);
  }

  onSeekEnd(cb: () => void) {
    this.progress.addEventListener("mouseup", cb);
  }

  onWheel(cb: (e: WheelEvent) => void) {
    this.progress.addEventListener("wheel", cb);
  }

  onKeydown(cb: (e: KeyboardEvent) => void) {
    this.progress.addEventListener("keydown", cb);
  }

  // ===== UI UPDATES =====


setCurrentTime(seconds: number) {
  this.currentTimeEl.textContent = this.formatTime(seconds);
  this.progress.value = String(seconds);
}

  // setProgress(time: number) {
  //   this.progress.value = String(time);
  // }

setDuration(seconds: number) {
  this.durationEl.textContent = this.formatTime(seconds);
  this.progress.max = String(seconds);
}

  // ===== HELPERS =====

  formatTime(seconds: number) {
    if (!isFinite(seconds) || isNaN(seconds)) return "0:00";

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }
}