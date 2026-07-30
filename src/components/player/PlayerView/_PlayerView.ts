import { el } from "redom";
import PlayerControls from "./_PlayerControls";
import PlayerTimeline from "./_PlayerTimeline";
import PlayerVolume from "./_PlayerVolume";
import PlayerWaves from "./_PlayerWaves";

export default class PlayerView {
  private controls: PlayerControls;
  private timeline: PlayerTimeline;
  private volume: PlayerVolume;
  private waves: PlayerWaves;

  public container: HTMLElement;

  constructor() {
    this.controls = new PlayerControls();
    this.timeline = new PlayerTimeline();
    this.volume = new PlayerVolume();
    this.waves = new PlayerWaves();

    this.container = el(".player", [
      this.controls.container,
      this.timeline.container,
      this.volume.container,
    ]);
  }

  // 🎧 CONTROLS EVENTS

  onPlayClick(cb: () => void) {
    this.controls.onPlayClick(cb);
  }

  onNextClick(cb: () => void) {
    this.controls.onNextClick(cb);
  }

  onPrevClick(cb: () => void) {
    this.controls.onPrevClick(cb);
  }

  onStopClick(cb: () => void) {
    this.controls.onStopClick(cb);
  }

  onFavClick(cb: () => void) {
    this.controls.onFavClick(cb);
  }

  onForwardClick(cb: () => void) {
    this.controls.onForwardClick(cb);
  }

  onBackwardClick(cb: () => void) {
    this.controls.onBackwardClick(cb);
  }

  onRenewClick(cb: () => void) {
    this.controls.onRenewClick(cb);
  }

  // 🔊 VOLUME

  onVolumeChange(cb: (v: number) => void) {
    this.volume.onVolumeChange(cb);
  }

  setVolume(v: number) {
    this.volume.setVolume(v);
  }

  getVolume(): number {
    return this.volume.getVolume();
  }

  // ⏱ TIMELINE

  onSeek(cb: (v: number) => void) {
    this.timeline.onSeek(cb);
  }

  onWheel(cb: (e: WheelEvent) => void) {
    this.timeline.onWheel(cb);
  }

  onKeydown(cb: (e: KeyboardEvent) => void) {
    this.timeline.onKeydown(cb);
  }

  // 🎯 STATE UPDATE

  setPlayState(isPlaying: boolean) {
    this.controls.setPlayState(isPlaying);
  }

  setProgress(percent: number) {
    this.timeline.setProgress(percent);
  }

  setCurrentTime(seconds: number) {
    this.timeline.setCurrentTime(seconds);
  }

  setDuration(duration: number) {
    this.timeline.setDuration(duration);
  }
  // WAVES
  setActive(isPlaying: boolean) {
    this.waves.setActive(isPlaying);
  }
}
