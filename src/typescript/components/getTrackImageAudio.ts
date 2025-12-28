import type { Track } from "../types/Track";

export const DEFAULT_IMAGE = "/assets/images/tracks/default.jpg";
export const DEFAULT_AUDIO = "/assets/audio/default.mp3";

/**
 * Возвращает путь к изображению трека или дефолт
 */
export function getTrackImage(track: Track): string {
  return track.image_url || DEFAULT_IMAGE;
}

/**
 * Возвращает путь к аудио трека или дефолт
 */
export function getTrackAudio(track: Track): string {
  return track.track_url || DEFAULT_AUDIO;
}