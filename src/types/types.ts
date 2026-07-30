import type { Track } from "../types/Track";

export type PlayerState = Readonly<{
  tracks: Track[];

  currentIndex: number;
  currentTrackId: number | null;

  isPlaying: boolean;

  currentTime: number;
  duration: number;

  volume: number;
}>;

export type Listener = (state: PlayerState) => void;

export type PlayerStore = {
  getState(): PlayerState;

  setTracks(tracks: Track[]): void;

  setCurrentIndex(index: number): void;
  setPlaying(value: boolean): void;
  setTime(time: number): void;
  setDuration(duration: number): void;
  setVolume(volume: number): void;

  next(): void;
  prev(): void;
  playById(id: number): void;
   toggle: () => void;

  subscribe(cb: Listener): () => void;
};