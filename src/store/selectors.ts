import type { AppState } from "./appStore";
export const getCurrentTrack = (state: AppState) =>
  state.tracks.find((t) => t.id === state.currentTrackId) ?? null;

export function getTrackUI(state: AppState, id: number) {
  return {
    isActive:
      state.currentTrackId === id && state.isPlaying,
    isFavorite: state.favorites.has(id),
  };
}

export function getPlayerUI(state: AppState) {
  return {
    isPlaying: state.isPlaying,
    currentTime: state.currentTime,
    duration: state.duration,
    volume: state.volume,
  };
}

export function getVisibleTracks(state: AppState) {
  let tracks = state.tracks;

  // favorites
  if (state.uiView === "favorites") {
    tracks = tracks.filter(track =>
      state.favorites.has(track.id)
    );
  }

  // search
  if (state.searchQuery.trim()) {
    const q = state.searchQuery.toLowerCase();

    tracks = tracks.filter(track =>
      track.title.toLowerCase().includes(q) ||
      track.artist.toLowerCase().includes(q)
    );
  }

  return tracks;
}

