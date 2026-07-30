import type { Track } from "../../types/Track";

// универсальная функция фильтрации
export default function filterTracks(tracks: Track[], query: string): Track[] {
  const lower = query.trim().toLowerCase();
  if (!lower) return tracks;

  return tracks.filter(
    (track) =>
      track.title.toLowerCase().includes(lower) ||
      track.artist.toLowerCase().includes(lower)
  );
}