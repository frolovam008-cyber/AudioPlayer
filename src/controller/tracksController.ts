import type { PlayerStore } from "../types/types";
import type AudioPlayer from "../components/player/_AudioPlayer";
import type PlayerView from "../components/player/PlayerView/_PlayerView";

export function createTracksController({
  store,
  player,
  view,
}: {
  store: PlayerStore;
  player: AudioPlayer;
  view: PlayerView;
}) {
  let isSyncing = false;

    // AUDIO → STORE
  
  player.onTimeUpdate((t: number) => {
    if (isSyncing) return;
    store.setTime(t);
  });

  player.onLoaded((d: number) => {
    store.setDuration(d);

    // ✅ play только после загрузки
    // const { isPlaying } = store.getState();
    // if (isPlaying) {
    //   player.play();
    // }
  });

  // player.onPlay(() => {
  //   store.setPlaying(true);
  // });

  // player.onPause(() => {
  //   store.setPlaying(false);
  // });

  player.onEnded(() => {
    store.next();
  });

    // VIEW → STORE / PLAYER
  
view.onPlayClick(() => {
  const { isPlaying } = store.getState();
  store.setPlaying(!isPlaying);
});

  view.onNextClick(() => store.next());
  view.onPrevClick(() => store.prev());

  view.onSeek((time: number) => {
    isSyncing = true;

    store.setTime(time);
    player.setTime(time);

    setTimeout(() => {
      isSyncing = false;
    }, 0);
  });

  view.onVolumeChange((v: number) => {
    store.setVolume(v);
    player.setVolume(v);
  });

    // STORE → PLAYER
  
store.subscribe((state) => {
  const track = state.tracks[state.currentIndex];
  if (!track) return;

  const isNewTrack = player.getSrc() !== track.audioUrl;

  if (isNewTrack) {
    player.load(track.audioUrl);
  }

  // ❗ ВСЕГДА синхронизируем напрямую
  if (state.isPlaying) {
    player.play();
  } else {
    player.pause();
  }

  player.setVolume(state.volume);
});
  
  return {
    playById(id: number) {
      store.playById(id);
    },
  };
}