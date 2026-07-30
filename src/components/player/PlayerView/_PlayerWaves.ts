import { el } from "redom";

export default class PlayerWaves {
  public container: HTMLElement;
  private waves: HTMLElement[] = [];

  constructor() {
    this.container = el(".player__wave");

    // создаём 5 волн
    for (let i = 0; i < 5; i++) {
      const wave = el(".wave") as HTMLElement;
      this.waves.push(wave);
      this.container.appendChild(wave);
    }
  }

  public setActive(active: boolean) {
    this.container.style.display = active ? "block" : "none";
  }
}