import { el, mount } from "redom";

import getTracks from "../../api/getTracks";
import getFavorites from "../../api/favorites/getFavorites";

import { addedTracks } from "../../components/tracksRender/getTacksAdded";
import { createAppStore } from "../../store/appStore";

import PlayerView from "../../components/player/PlayerView/_PlayerView";
import AudioPlayer from "../../components/player/_AudioPlayer";

import { createAppController } from "../../controller/appController";

import TrackRow from "../../components/tracksTable/_TrackRow";
import { createTableElement } from "../../components/tracksTable/createTableElement";

import { mountMany } from "../../helpers/mountMany";

export async function createMain({
  footer,
  store,
}: {
  footer: any;
  store: ReturnType<typeof createAppStore>;
}) {
  // ROOT

  const main = el("main.main");

  const audio = el("div.audio");

  const container = el("div.audio__container");

  const aside = el("aside.audio__aside");

  const tracksContainer = el("div.audio__track");

  // ASIDE NAV

  const nav = el("div.audio__nav");

  const tracksBtn = el(
    "button.btn.btn__aside.active",
    "Треки",
  ) as HTMLButtonElement;

  const favBtn = el("button.btn.btn__aside", "Избранное") as HTMLButtonElement;

  // CARD CONTAINER

  const cardContainer = el("div.audio__card");

  // BUILD LAYOUT

  mountMany(nav, tracksBtn, favBtn);

  mountMany(aside, nav, cardContainer);

  mountMany(container, aside, tracksContainer);

  mount(audio, container);

  mount(main, audio);

  // CORE

  const view = new PlayerView();

  const player = new AudioPlayer();

  const { table, tbody } = createTableElement();

  mount(footer.playerContainer, view.container);

  // LOAD DATA

  const rawTracks = await getTracks();

  const rawFavorites = await getFavorites();
  console.log("FAVORITES FROM API:", rawFavorites);

  store.setFavorites(new Set(rawFavorites.map((t: any) => t.id)));

  const tracks = await addedTracks(
    rawTracks,
    rawFavorites.map((t: any) => t.id),
  );

  // INIT STORE

  store.setTracks(tracks);

  // TABLE
const scrollContainer = el("div.audio__table-scroll");
mount(tracksContainer, scrollContainer);
mount(scrollContainer, table);


  const controller = createAppController({
    store,
    player,
    view,
    tbody,
    cardContainer,
    scrollContainer,
  });

  
  // ROWS

  tracks.forEach((track) => {
    const row = new TrackRow(track);

    controller.registerRow(row, track.id);
  });


  controller.init();

  // NAV EVENTS

  tracksBtn.addEventListener("click", () => {
    store.setUIView("tracks");

    tracksBtn.classList.add("active");
    favBtn.classList.remove("active");
  });

  favBtn.addEventListener("click", () => {
    store.setUIView("favorites");

    favBtn.classList.add("active");
    tracksBtn.classList.remove("active");
  });

  return main;
}
