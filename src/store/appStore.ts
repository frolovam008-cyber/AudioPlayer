import type { Track } from "../types/Track";
import { getVisibleTracks } from "./selectors";

export type UIView = "tracks" | "favorites";
export type UIMode = "pagination" | "infinite";

export type AppState = {
  tracks: Track[];
  currentTrackId: number | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  favorites: Set<number>;
  uiView: UIView;
  searchQuery: string;
  page: number;
  pageSize: number;
  UIMode: UIMode;
};

type Listener = (state: AppState) => void;

export function createAppStore() {
  let state: AppState = {
    tracks: [],
    currentTrackId: null,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 1,
    favorites: new Set(),
    uiView: "tracks",
    searchQuery: "",
    UIMode: "pagination",
    page: 0,
    pageSize: 10,
  };

  const listeners = new Set<Listener>();

  const emit = () => {
    listeners.forEach((l) => l(state));
  };

  const setState = (patch: Partial<AppState>) => {
    let changed = false;

    for (const key in patch) {
      if (state[key as keyof AppState] !== patch[key as keyof AppState]) {
        changed = true;
        break;
      }
    }

    if (!changed) return;

    const nextState = {
      ...state,
      ...patch,
    };

    // AUTO RESET PAGINATION (SAFE LOGIC)
    const resetPaginationKeys = ["searchQuery", "uiView", "tracks"];

    const shouldResetPage = Object.keys(patch).some((k) =>
      resetPaginationKeys.includes(k),
    );

    state = Object.freeze({
      ...nextState,
      page: shouldResetPage ? 0 : nextState.page,
    });

    emit();
  };

  // PLAYLIST
  const getPlaylist = () => getVisibleTracks(state);

  // PUBLIC API

  return {
    getState() {
      return state;
    },

    setPage(page: number) {
      setState({ page });
    },

    //  UI
    setUIView(view: UIView) {
      setState({ uiView: view });
    },

    setUIMode(mode: "pagination" | "infinite") {
      setState({ UIMode: mode });
    },

    //  TRACKS
    setTracks(tracks: Track[]) {
      setState({
        tracks,
        currentTrackId: tracks[0]?.id ?? null,
        currentTime: 0,
        duration: 0,
        isPlaying: false,
      });
    },

    playById(id: number) {
      const trackExists = state.tracks.some((t) => t.id === id);
      if (!trackExists) return;

      const isSame = state.currentTrackId === id;

      setState({
        currentTrackId: id,
        currentTime: isSame ? state.currentTime : 0,
        isPlaying: true,
      });
    },

    toggle() {
      if (!state.currentTrackId) return;

      setState({ isPlaying: !state.isPlaying });
    },

    stop() {
      setState({
        isPlaying: false,
        currentTime: 0,
      });
    },

    //FORWARD / BACKWARD
forward() {
  const nextTime = Math.min(
    state.currentTime + 10,
    state.duration
  );

  setState({
    currentTime: nextTime,
  });

  return nextTime;
},

backward() {
  const state = this.getState();

  const nextTime = Math.max(
    state.currentTime - 10,
    0
  );

  setState({
    currentTime: nextTime,
  });
},

    // NEXT / PREV

    next() {
      const tracks = getPlaylist();
      if (!tracks.length) return;

      const index = tracks.findIndex((t) => t.id === state.currentTrackId);

      if (index === -1) return;

      const nextIndex = (index + 1) % tracks.length;

      setState({
        currentTrackId: tracks[nextIndex].id,
        currentTime: 0,
        isPlaying: true,
      });
    },

    prev() {
      const tracks = getPlaylist();
      if (!tracks.length) return;

      const index = tracks.findIndex((t) => t.id === state.currentTrackId);

      if (index === -1) return;

      const prevIndex = (index - 1 + tracks.length) % tracks.length;

      setState({
        currentTrackId: tracks[prevIndex].id,
        currentTime: 0,
        isPlaying: true,
      });
    },

    //  PLAYER
    setTime(time: number) {
      setState({ currentTime: time });
    },

    setDuration(duration: number) {
      setState({ duration });
    },

    setVolume(volume: number) {
      setState({ volume });
    },

    //  FAVORITES
    setFavorites(favorites: Set<number>) {
      setState({ favorites });
    },

    toggleFavorite(id: number) {
      const favorites = new Set(state.favorites);

      if (favorites.has(id)) {
        favorites.delete(id);
      } else {
        favorites.add(id);
      }

      setState({ favorites });
    },

    //  SEARCH
    setSearchQuery(searchQuery: string) {
      setState({ searchQuery });
    },

    //  SUBSCRIBE
    subscribe(cb: Listener) {
      listeners.add(cb);
      cb(state);

      return () => listeners.delete(cb);
    },
  };
}
