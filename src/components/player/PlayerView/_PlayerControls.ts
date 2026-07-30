import { el } from "redom";
import createIcon from "../../../helpers/createIcon";

export default class PlayerControls {
  public container: HTMLElement;

  public playBtn: HTMLButtonElement;
  public nextTrackBtn: HTMLButtonElement;
  public prevTrackBtn: HTMLButtonElement;
  public stopBtn: HTMLButtonElement;
  public favBtn: HTMLButtonElement;
  public forwardBtn: HTMLButtonElement;
  public backwardBtn: HTMLButtonElement;
  public renewBtn: HTMLButtonElement;

  private iconWrap: HTMLElement;

  constructor() {
    this.iconWrap = el("span.player__icon");

    // 🎯 PLAY (динамическая иконка)
    this.playBtn = el("button.player__btn", [
      this.iconWrap,
    ]) as HTMLButtonElement;

    // 🎧 остальные кнопки
    this.prevTrackBtn = this.createButton("icon-previous-track");
    this.backwardBtn = this.createButton("icon-backward");
    this.forwardBtn = this.createButton("icon-forward");
    this.stopBtn = this.createButton("icon-stop");
    this.nextTrackBtn = this.createButton("icon-next-track");
    this.renewBtn = this.createButton("icon-renew");
    this.favBtn = this.createButton("icon-heart");

    // 📦 контейнер
    this.container = el(".player__controls", [
      this.prevTrackBtn,
      this.backwardBtn,
      this.playBtn,
      this.forwardBtn,
      this.stopBtn,
      this.nextTrackBtn,
      this.renewBtn,
      this.favBtn,
    ]);
  }

  // HELPERS

  private createButton(icon: string): HTMLButtonElement {
    return el("button.player__btn", [
      createIcon(icon, 32, 32, "audio__icon"),
    ]) as HTMLButtonElement;
  }

  // UI UPDATE (controlled externally)

  public setPlayState(isPlaying: boolean) {
    this.iconWrap.innerHTML = "";

    this.iconWrap.append(
      createIcon(
        isPlaying ? "icon-pause" : "icon-play",
        32,
        32,
        "audio__icon-play"
      )
    );
  }

  // EVENTS API (controller injects logic)

  public onPlayClick(cb: () => void) {
    this.playBtn.addEventListener("click", cb);
  }

  public onNextClick(cb: () => void) {
    this.nextTrackBtn.addEventListener("click", cb);
  }

  public onPrevClick(cb: () => void) {
    this.prevTrackBtn.addEventListener("click", cb);
  }

  public onStopClick(cb: () => void) {
    this.stopBtn.addEventListener("click", cb);
  }

  public onFavClick(cb: () => void) {
    this.favBtn.addEventListener("click", cb);
  }

  public onForwardClick(cb: () => void) {
    this.forwardBtn.addEventListener("click", cb);
  }

  public onBackwardClick(cb: () => void) {
    this.backwardBtn.addEventListener("click", cb);
  }

  public onRenewClick(cb: () => void) {
    this.renewBtn.addEventListener("click", cb);
  }
}

