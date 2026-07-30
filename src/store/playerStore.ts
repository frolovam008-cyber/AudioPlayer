// import type { Track } from "../types/Track";
// import type { PlayerState, PlayerStore, Listener } from "../types/types";

// export function createPlayerStore(): PlayerStore {
//   let state: PlayerState = {
//     tracks: [],
//     currentIndex: -1,
//     currentTrackId: null,

//     isPlaying: false,

//     currentTime: 0,
//     duration: 0,

//     volume: 1,
//   };

//   const listeners = new Set<Listener>();

//   const emit = () => {
//     listeners.forEach((l) => l(state));
//   };

//   const setState = (patch: Partial<PlayerState>) => {
//     let hasChanges = false;

//     for (const key in patch) {
//       if (state[key as keyof PlayerState] !== patch[key as keyof PlayerState]) {
//         hasChanges = true;
//         break;
//       }
//     }

//     if (!hasChanges) return;

//     state = Object.freeze({ ...state, ...patch });
//     emit();
//   };

//   return {
//     // GETTERS

//     getState() {
//       return state;
//     },

//     // BASIC SETTERS

//     setTracks(tracks: Track[]) {
//       setState({
//         tracks,
//         currentIndex: tracks.length ? 0 : -1,
//         currentTrackId: tracks[0]?.id ?? null,
//         currentTime: 0,
//         duration: 0,
//         isPlaying: false,
//       });
//     },

//     setCurrentIndex(index: number) {
//       const track = state.tracks[index];
//       if (!track) return;

//       setState({
//         currentIndex: index,
//         currentTrackId: track.id,
//         currentTime: 0,
//         duration: 0,
//       });
//     },

//     setPlaying(value: boolean) {
//       setState({ isPlaying: value });
//     },

//     setTime(time: number) {
//       setState({ currentTime: time });
//     },

//     setDuration(duration: number) {
//       setState({ duration });
//     },

//     setVolume(volume: number) {
//       setState({ volume });
//     },

//     // NAVIGATION

//     next() {
//       const { tracks, currentIndex } = state;
//       if (!tracks.length) return;

//       const nextIndex = (currentIndex + 1) % tracks.length;

//       setState({
//         currentIndex: nextIndex,
//         currentTrackId: tracks[nextIndex].id,
//         isPlaying: true,
//         currentTime: 0,
//       });
//     },

//     prev() {
//       const { tracks, currentIndex } = state;
//       if (!tracks.length) return;

//       const prevIndex = (currentIndex - 1 + tracks.length) % tracks.length;

//       setState({
//         currentIndex: prevIndex,
//         currentTrackId: tracks[prevIndex].id,
//         isPlaying: true,
//         currentTime: 0,
//       });
//     },

//     playById(id: number) {
//       const index = state.tracks.findIndex((t) => t.id === id);
//       if (index === -1) return;

//       const isSame = state.currentIndex === index;

//       setState({
//         currentIndex: index,
//         currentTrackId: id,
//         currentTime: isSame ? state.currentTime : 0,
//         isPlaying: true, // ✅ ВСЕГДА play (без toggle)
//       });
//     },

// toggle() {
//   const state = this.getState();

//   if (!state.currentTrackId) return;

//   setState({
//     currentIndex: state.currentIndex,
//     isPlaying: !state.isPlaying,
//   });
// },

//     // SUBSCRIBE

//     subscribe(cb: Listener) {
//       listeners.add(cb);
//       cb(state);

//       return () => listeners.delete(cb);
//     },
//   };
// }
