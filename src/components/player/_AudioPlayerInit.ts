// import type { Track } from "../../types/Track";
// import { getTrackAudio, DEFAULT_AUDIO } from "../getTrackImageAudio";
// import PlayerView from "./PlayerView/_PlayerView";

// export class AudioPlayer {
//   private tracks: Track[] = [];
//   private currentIndex = 0;
//   private audio: HTMLAudioElement;
//   private view: PlayerView;
//   // listeners for external UI sync: (id | null, isPlaying) => void
//   private listeners: ((id: number | null, isPlaying: boolean) => void)[] = [];

//   public toggleTrackById(id: number) {
//     const index = this.tracks.findIndex((t) => t.id === id);
//     if (index === -1) return;

//     if (index === this.currentIndex) {
//       if (this.audio.paused) {
//         this.audio.play().catch((err) => console.error(err));
//       } else {
//         this.audio.pause();
//       }
//     } else {
//       this.loadTrack(index);
//       this.audio.play().catch((err) => console.error(err));
//     }

//     this.emitState();
//   }

//   public getCurrentTrackId() {
//     return this.tracks[this.currentIndex]?.id ?? null;
//   }

//   constructor(view: PlayerView, tracks: Track[] = []) {

//     this.tracks = tracks;
//     this.audio = new Audio();
//     this.view = view;

//       // volume init
//   const saved = localStorage.getItem("volume");

//   if (saved !== null) {
//     const volume = Number(saved);
//     this.audio.volume = volume;
//     this.view.setVolume(volume);
//   }
    
//     // handlers
//     // player
//     this.view.onPlayClick(() =>this.togglePlay());
//     this.view.onNextClick(() => this.nextTrack());
//     this.view.onPrevClick(() => this.prevTrack());
//     this.view.onStopClick(() => this.stop());
//     this.view.onForwardClick(() => this.seekRelative(10));
//     this.view.onBackwardClick( () => this.seekRelative(-10));
//     this.view.onRenewClick(() => this.stop());

//     // timeline
//     this.view.onKeydown((e) => this.handleKeydown(e));
//     this.view.onWheel((e) => this.handleWheel(e));
//     this.view.onSeek((time) => this.seek(time));

//     // volume
//     this.view.onVolumeChange((v) => {
//     this.audio.volume = v;
//     localStorage.setItem("volume", String(v));
//   });

//     // audio
//     this.audio.addEventListener("timeupdate", () => this.updateProgress());
//     this.audio.addEventListener("ended", () => {
//       this.emitState(); // ensure listeners see that playback ended
//       this.nextTrack();
//     });
//     this.audio.addEventListener("play", () => this.emitState());
//     this.audio.addEventListener("pause", () => this.emitState());
   

//     if (this.tracks.length > 0) {
//       this.loadTrack(this.currentIndex);
//     }
//   }

// // PLAYER CONTROLS

//   private togglePlay() {
//     if (this.audio.paused) {
//       this.audio.play().catch((err) => console.error("play error", err));
//     } else {
//       this.audio.pause();
//     }
//     // emitState handled via audio's play/pause events
//   }

//     private nextTrack() {
//     if (this.tracks.length === 0) return;
//     // зацикливание массив проигрывается снова
//     const next = (this.currentIndex + 1) % this.tracks.length;
//     this.loadTrack(next);
//     this.audio.play().catch((err) => console.error("play error", err));
//   }

//   private prevTrack() {
//     if (this.tracks.length === 0) return;
//      // зацикливание массив проигрывается снова
//     const prev =
//       (this.currentIndex - 1 + this.tracks.length) % this.tracks.length;
//     this.loadTrack(prev);
//     this.audio.play().catch((err) => console.error("play error", err));
//   }

//     private stop() {
//     this.audio.pause();
//     this.audio.currentTime = 0;
//     this.emitState();
//   }

  
//   public pause() {
//     this.audio.pause();
//     this.emitState();
//   }

//   // TIMELINE

//   private seek(time: number) {
//   if (!this.audio.duration) return;
//   this.audio.currentTime = time;
// }

// private updateProgress() {
//   this.view.setProgress(this.audio.currentTime);
//   this.view.setCurrentTime(
//     this.formatTime(this.audio.currentTime)
//   );
// }

//   // ===== HELPERS =====

//   formatTime(seconds: number) {
//     if (!isFinite(seconds) || isNaN(seconds)) return "0:00";

//     const mins = Math.floor(seconds / 60);
//     const secs = Math.floor(seconds % 60);

//     return `${mins}:${secs.toString().padStart(2, "0")}`;
//   }

//     private seekRelative(seconds: number) {
//     if (!this.audio.duration) return;
//     let newTime = this.audio.currentTime + seconds;
//     if (newTime < 0) newTime = 0;
//     if (newTime > this.audio.duration) newTime = this.audio.duration;
//     this.audio.currentTime = newTime;
//   }

//   private handleKeydown(e: KeyboardEvent) {
//     switch (e.key) {
//       case "ArrowLeft":
//         this.seekRelative(-10);
//         break;
//       case "ArrowRight":
//         this.seekRelative(10);
//         break;
//     }
//   }

//   private handleWheel(e: WheelEvent) {
//     e.preventDefault();
//     const step = 5;
//     if (e.deltaY < 0) {
//       this.seekRelative(step);
//     } else {
//       this.seekRelative(-step);
//     }
//   }

//    // ---------- Public API for other components ----------
//   public setTracks(tracks: Track[]) {
//     this.tracks = tracks;
//     this.currentIndex = 0;
//     if (tracks.length > 0) this.loadTrack(0);
//     else {
//       this.audio.src = "";
//       this.emitState();
//     }
//   }

//   /**
//    * Play track by id. If it's already the current one and paused -> resume.
//    */
//   public playTrackById(id: number) {
//     const index = this.tracks.findIndex((t) => t.id === id);
//     if (index === -1) return;

//     if (index !== this.currentIndex) {
//       this.loadTrack(index);
//     }
//     // play (if already playing, this is a no-op)
//     this.audio.play().catch((err) => {
//       console.error("Audio play failed:", err);
//     });
//     this.emitState();
//   }

//   public pauseTrackById(id: number) {
//     if (this.tracks[this.currentIndex]?.id === id && !this.audio.paused) {
//       this.audio.pause();
//       this.emitState();
//     }
//   }



//   public isPlaying(id: number) {
//     const currentId = this.tracks[this.currentIndex]?.id ?? null;
//     return currentId === id && !!this.audio && !this.audio.paused;
//   }

 
//   /**
//    * Subscribe to state changes. Returns unsubscribe function.
//    * cb receives (currentTrackId | null, isPlaying)
//    */
//   public onStateChange(cb: (id: number | null, isPlaying: boolean) => void) {
//     this.listeners.push(cb);
//     // call immediately with current state so subscriber initializes correctly
//     try {
//       const id = this.tracks[this.currentIndex]?.id ?? null;
//       const isPlaying = !!this.audio && !this.audio.paused;
//       cb(id, isPlaying);
//     } catch (err) {
//       console.error("onStateChange initial call error:", err);
//     }
//     return () => {
//       const idx = this.listeners.indexOf(cb);
//       if (idx !== -1) this.listeners.splice(idx, 1);
//     };
//   }

//   // ---------- Internal helpers ----------
//   private emitState() {
//     const id = this.tracks[this.currentIndex]?.id ?? null;
//     const isPlaying = !!this.audio && !this.audio.paused;
//     for (const cb of [...this.listeners]) {
//       try {
//         cb(id, isPlaying);
//       } catch (err) {
//         console.error("AudioPlayer listener error:", err);
//       }
//     }
//     // update player's own UI (play button / wave)
//     this.view.setPlayState(isPlaying);
//     this.view.setActive(isPlaying)
//   }

  

//   private loadTrack(index: number) {
//     this.currentIndex = index;
//     const track = this.tracks[index];
//     if (!track) {
//       this.audio.src = "";
//       this.view.setDuration(0);
//       this.emitState();
//       return;
//     }

//     this.audio.src = getTrackAudio(track);
//     this.audio.load();

//     this.audio.onerror = () => {
//       if (this.audio.src !== DEFAULT_AUDIO) {
//         console.warn(`Аудио не загрузилось: ${this.audio.src}, ставим дефолт`);
//         this.audio.src = DEFAULT_AUDIO;
//         this.audio.load();
//       } else {
//         console.error("Даже дефолтный трек не удалось загрузить!");
//       }
//     };

//     this.audio.onloadedmetadata = () => {
//       this.view.setDuration(this.audio.duration);
//       this.emitState();
//     };
//   }

// }

