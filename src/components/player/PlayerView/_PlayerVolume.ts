import { el } from "redom";
import createIcon from "../../../helpers/createIcon";

export default class PlayerVolume {
  public container: HTMLElement;
  public volumeBar: HTMLInputElement;
  public iconWrap: HTMLElement;

  public icons: {
    soundOn: SVGSVGElement;
    soundOff: SVGSVGElement;
  };

  constructor() {
    // 🎧 иконки
    this.icons = {
      soundOn: createIcon("icon-volume", 24, 24, "audio__icon"),
      soundOff: createIcon("icon-mute", 24, 24, "audio__icon"),
    };

    this.iconWrap = el("span.player__volume-icon");

    // 🎚 slider
    this.volumeBar = el("input.player__volume", {
      type: "range",
      min: "0",
      max: "1",
      step: "0.01",
      value: "0.5",
    }) as HTMLInputElement;

    // 📦 контейнер
    this.container = el(".player__volume-wrap", [
      this.iconWrap,
      this.volumeBar,
    ]);

    // стартовое состояние
    this.updateIcon(Number(this.volumeBar.value));
  }

  // 🎯 UI STATE

  private updateIcon(value: number) {
    const icon = value === 0 ? this.icons.soundOff : this.icons.soundOn;
    this.iconWrap.replaceChildren(icon);
  }

  // 🎧 API

  public getVolume(): number {
    return Number(this.volumeBar.value);
  }

  public setVolume(value: number) {
    const v = Math.max(0, Math.min(1, value));

    this.volumeBar.value = String(v);
    this.updateIcon(v);
  }

  public onVolumeChange(cb: (value: number) => void) {
    this.volumeBar.addEventListener("input", () => {
      const value = Number(this.volumeBar.value);

      this.updateIcon(value);
      cb(value);
    });
  }
}
