import type AudioPlayer from "../components/player/_AudioPlayer";
import type PlayerView from "../components/player/PlayerView/_PlayerView";
import type TrackRow from "../components/tracksTable/_TrackRow";
import type { createAppStore, AppState } from "../store/appStore";

import addToFavorites from "../api/favorites/addToFavorites";
import removeFromFavorites from "../api/favorites/removeFromFavorites";

import {
  getCurrentTrack,
  getTrackUI,
  getPlayerUI,
  getVisibleTracks,
} from "../store/selectors";

import TrackCard from "../components/_TrackCard";

export function createAppController({
  store,
  player,
  view,
  tbody,
  cardContainer,
  scrollContainer,
}: {
  store: ReturnType<typeof createAppStore>;
  player: AudioPlayer;
  view: PlayerView;
  tbody: HTMLElement;
  cardContainer: HTMLElement;
  scrollContainer: HTMLElement;
}) {
  // STATE

  const rows = new Map<number, TrackRow>();

  let card: TrackCard | null = null;
  let prevState: AppState | null = null;

  // lazyOffset = сколько треков уже показано на mobile
  let lazyOffset = 0;

  let isLoading = false;
  let hasMore = true;

  const isMobile = () => window.innerWidth < 768;

  let paginationContainer: HTMLElement | null = null;

  // ROWS

  function registerRow(row: TrackRow, trackId: number) {
    rows.set(trackId, row);

    row.onPlay = handlePlay;
    row.onFav = handleFavorite;

    // обязательно создаем DOM внутри row
    row.getElement();
  }

  // ACTIONS

  function handlePlay(id: number) {
    const state = store.getState();

    if (state.currentTrackId === id) {
      store.toggle();
      return;
    }

    store.playById(id);
  }

  async function handleFavorite(id: number) {
    const state = store.getState();

    const isFav = state.favorites.has(id);

    if (isFav) {
      const res = await removeFromFavorites(id);

      if (res) {
        store.toggleFavorite(id);
      }
    } else {
      const res = await addToFavorites(id);

      if (res) {
        store.toggleFavorite(id);
      }
    }
  }

  // STORE

  store.subscribe((state) => {
    reconcile(state, prevState);

    prevState = state;
  });

  // RECONCILE

  function reconcile(state: AppState, prev: AppState | null) {
    const mobile = isMobile();

    // reset lazy loading при смене вкладки/поиска
    if (
      !prev ||
      prev.searchQuery !== state.searchQuery ||
      prev.uiView !== state.uiView
    ) {
      lazyOffset = state.pageSize;
      hasMore = true;
    }

    const shouldRerenderTracks =
      !prev ||
      prev.searchQuery !== state.searchQuery ||
      prev.uiView !== state.uiView ||
      (!mobile && prev.page !== state.page) ||
      prev.favorites !== state.favorites;

    if (shouldRerenderTracks) {
      syncVisibleTracks(state);

      // pagination только desktop
      if (!mobile) {
        renderPagination(state);
      } else {
        hidePagination();
      }
    }

    syncRows(state, prev);

    const track = getCurrentTrack(state);

    if (!track) {
      syncCard(state);
      return;
    }

    syncAudio(state, track.audioUrl);
    syncPlayerView(state);
    syncCard(state);
  }

  // TRACKS

  function getFilteredTracks(state: AppState) {
    return getVisibleTracks(state);
  }

  // desktop pagination
  function getPagedTracks(state: AppState) {
    const tracks = getFilteredTracks(state);

    const start = state.page * state.pageSize;
    const end = start + state.pageSize;

    return tracks.slice(start, end);
  }

  // mobile lazy loading
  function getLazyTracks(state: AppState) {
    const tracks = getFilteredTracks(state);

    return tracks.slice(0, lazyOffset);
  }

  // единый источник истины
  function getRenderTracks(state: AppState) {
    return isMobile() ? getLazyTracks(state) : getPagedTracks(state);
  }

  function syncVisibleTracks(state: AppState) {
    tbody.innerHTML = "";

    const tracks = getRenderTracks(state);

    tracks.forEach((track) => {
      const row = rows.get(track.id);

      if (!row) return;

      tbody.append(row.getElement());

      syncRow(row, track.id);
    });
  }

  // PAGINATION

  function ensurePaginationContainer() {
    if (paginationContainer) return;

    paginationContainer = document.createElement("ul");

    paginationContainer.classList.add("audio__pagination-list");

    const table = tbody.closest("table");

    table?.before(paginationContainer);
  }

  // скрываем pagination на mobile
  function hidePagination() {
    if (!paginationContainer) return;

    paginationContainer.innerHTML = "";
  }

  function renderPagination(state: AppState) {
    ensurePaginationContainer();

    if (!paginationContainer) return;

    paginationContainer.innerHTML = "";

    const total = getFilteredTracks(state).length;

    const totalPages = Math.ceil(total / state.pageSize);

    for (let i = 0; i < totalPages; i++) {
      const li = document.createElement("li");

      li.classList.add("audio__pagination-item");

      const button = document.createElement("button");

      button.textContent = String(i + 1);

      button.classList.add("btn__style", "btn--pagination");

      if (i === state.page) {
        button.classList.add("active");
      }

      button.addEventListener("click", () => {
        store.setPage(i);
      });

      li.append(button);

      paginationContainer.append(li);
    }
  }

  // LAZY LOADING

  function initLazyLoading() {
    scrollContainer.addEventListener("scroll", () => {
      console.log("SCROLL");
      if (!isMobile()) return;

      if (isLoading || !hasMore) return;

      if (!isBottom(scrollContainer)) return;

      const state = store.getState();

      const total = getFilteredTracks(state).length;

      // прибавляем pageSize
      const nextOffset = lazyOffset + state.pageSize;

      if (nextOffset >= total) {
        hasMore = false;
      }

      isLoading = true;

      lazyOffset = nextOffset;

      syncVisibleTracks(state);

      isLoading = false;
    });
  }

  function isBottom(el: HTMLElement) {
    return el.scrollTop + el.clientHeight >= el.scrollHeight - 150;
  }

  // CARD

  function syncCard(state: AppState) {
    const track = getCurrentTrack(state);

    if (!track) {
      cardContainer.innerHTML = "";

      card = null;

      return;
    }

    if (!card) {
      card = new TrackCard(track);

      card.onPlay = handlePlay;
      card.onFavorite = handleFavorite;

      cardContainer.append(card.getElement());
    }

    if (state.currentTrackId !== prevState?.currentTrackId) {
      card.setTrack(track);
    }

    card.update({
      isPlaying: state.isPlaying,
      currentId: state.currentTrackId,
      favorites: state.favorites,
    });
  }

  // AUDIO

  function syncAudio(state: AppState, audioUrl: string) {
    if (player.getSrc() !== audioUrl) {
      player.load(audioUrl);
    }

    state.isPlaying ? player.play() : player.pause();

    player.setVolume(state.volume);

    if (!state.isPlaying && state.currentTime === 0) {
      player.setTime(0);
    }
  }

  // PLAYER VIEW

  function syncPlayerView(state: AppState) {
    const ui = getPlayerUI(state);

    view.setPlayState(ui.isPlaying);
    view.setCurrentTime(ui.currentTime);
    view.setDuration(ui.duration);
  }

  // VIEW EVENTS

  view.onPlayClick(() => {
    store.toggle();
  });

  view.onStopClick(() => {
    store.stop();
  });

  view.onNextClick(() => {
    store.next();
  });

  view.onPrevClick(() => {
    store.prev();
  });

  view.onFavClick(() => {
    const state = store.getState();

    const id = state.currentTrackId;
    if (id === null) return;
    store.toggleFavorite(id);
    return;
  });

view.onForwardClick(() => {
  const nextTime = store.forward();

  player.setTime(nextTime);
});

view.onBackwardClick(() => {
  store.backward();

  player.setTime(store.getState().currentTime);
});

  view.onSeek((time) => {
    store.setTime(time);
    player.setTime(time);
  });

  view.onVolumeChange((volume) => {
    store.setVolume(volume);

    player.setVolume(volume);
  });

  // AUDIO EVENTS

//   player.onTimeUpdate((time) => {
//   store.setTime(time);
// });

  player.onTimeUpdate((time) => {
    if (store.getState().isPlaying) {
      store.setTime(time);
    }
  });

  player.onLoaded((duration) => {
    store.setDuration(duration);
  });

  player.onEnded(() => {
    store.next();
  });

  // ROWS

  function syncRow(row: TrackRow, id: number) {
    const state = store.getState();

    const ui = getTrackUI(state, id);

    row.updatePlayer(ui.isActive);

    row.updateFavorite(ui.isFavorite);
  }

  function syncRows(state: AppState, prev: AppState | null) {
    // X button в favorites
    const isFavView = state.uiView === "favorites";

    rows.forEach((row) => {
      row.updateView?.(isFavView);
    });

    if (!prev) {
      rows.forEach((row, id) => {
        const ui = getTrackUI(state, id);

        row.updatePlayer(ui.isActive);

        row.updateFavorite(ui.isFavorite);
      });

      return;
    }

    const prevId = prev.currentTrackId;
    const nextId = state.currentTrackId;

    if (prevId !== nextId) {
      if (prevId !== null) {
        rows.get(prevId)?.updatePlayer(false);
      }

      if (nextId !== null) {
        rows.get(nextId)?.updatePlayer(state.isPlaying);
      }
    }

    if (prevId === nextId && nextId !== null) {
      rows.get(nextId)?.updatePlayer(state.isPlaying);
    }

    prev.favorites.forEach((id) => {
      if (!state.favorites.has(id)) {
        rows.get(id)?.updateFavorite(false);
      }
    });

    state.favorites.forEach((id) => {
      if (!prev.favorites.has(id)) {
        rows.get(id)?.updateFavorite(true);
      }
    });
  }

  // INIT

  function init() {
    const state = store.getState();

    // первый mobile render
    if (isMobile()) {
      lazyOffset = state.pageSize;
    } else {
      store.setPage(0);
    }
    // lazyOffset = state.pageSize;

    syncVisibleTracks(state);

    if (!isMobile()) {
      renderPagination(state);
    }

    syncRows(state, null);

    syncCard(state);

    initLazyLoading();

    // чтобы reconcile корректно сравнивал
    prevState = state;
  }

  return {
    registerRow,
    init,
  };
}
