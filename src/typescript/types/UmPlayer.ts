import type { UmTrack } from "./UmTrack";

export interface PlayerControls{
  player: HTMLElement;
  audio: HTMLAudioElement;
  setTrack: (track: UmTrack, timerEl: HTMLElement) => void;
};
