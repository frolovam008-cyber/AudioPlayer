// import "../../style.scss";
// import "virtual:svg-icons-register";

// import { el, mount } from "redom";
// import getTracks from "../api/getTracks";
// import { addedTracks } from "../components/getTacksAdded";
// import initAuth from "../api/initAuth";
// // import paginate from "../components/paginate";
// import { Button } from "../components/_Button";
// import { SearchInput } from "../components/_SearchInput";
// import createIcon from "../components/createIcon";
// // import player from "../components/_AudioPlayer";
// import getFavorites from "../api/getFavorites";
// import { createTableElement } from "../components/createTableElement";
// import type { Track } from "../types/Track";
// import filterTracks from "../components/filterTracks";
// import { createLogo } from "../components/createLogo";
// import { initTracksRendering } from "../components/initTracksRendering";
// import PlayerView from "../components/PlayerView/_PlayerView";
// import { AudioPlayer } from "../components/_AudioPlayer";

// export const trackCardContainer = el("div.audio__track-card-container");

// export async function HomePage() {
//   const page = el("div.page.container");

//   const header = el("header.header__container");
//   const main = el("main.main");
//   const audio = el("div.audio");
//   const audioContainer = el("div.audio__container");
//   const footer = el("footer.footer");

//   const headerLogoLink = el("a.header__logo-link");
//   const headerSearch = el("div.header__search");
//   const headerUser = el("a.header__user") as HTMLAnchorElement;

//   const audioAside = el("div.audio__aside");
//   const audioTracksContainer = el("div.audio__track");

//   const audioPlayerContainer = el("div.footer__player-container");

//   const playerView = new PlayerView();
//   const player = new AudioPlayer(playerView);

//   mount(headerLogoLink, createLogo());

//   mount(header, headerLogoLink);
//   mount(header, headerSearch);
//   mount(header, headerUser);

//   mount(audioContainer, audioAside);
//   mount(audioContainer, audioTracksContainer);
//   mount(audio, audioContainer);
//   mount(main, audio);
//   mount(footer, audioPlayerContainer);

//   mount(page, header);
//   mount(page, main);
//   mount(page, footer);

//   // --- Кнопка профиля ---
//   const user = await initAuth();

//   const userAvatar = el("img.header__user-avatar", {
//     src: user.avatar || "/default-avatar.png",
//     alt: user.name || "Пользователь",
//   });
//   const userName = el("span.header__user-name", user.name || "Гость");

//   headerUser.href = "#/profile"; // просто hash
//   mount(headerUser, userAvatar);
//   mount(headerUser, userName);

//   // --- Кнопка игры ---
//   const gameLink = el("a.audio__game", {
//     href: "#/umgame",
//   }) as HTMLAnchorElement;
//   const gameAvatar = el("img.audio__game-avatar", {
//     src: "/assets/images/um-game/um-btn.png",
//     alt: "UMgame",
//   });
//   mount(gameLink, gameAvatar);
//   mount(audioAside, gameLink);

//   // --- Избранное и треки ---
//   const rawFavoriteTracks: Track[] = await getFavorites();
//   const favorites = rawFavoriteTracks.map((track) => track.id);

//   const rawTracks = await getTracks();
//   const tracks = await addedTracks(rawTracks, favorites);

//   let currentTracks: Track[] = tracks;

//   // --- Поиск ---
//   const search = new SearchInput({
//     placeholder: "Искать трек...",
//     onInput: (val) => {
//       const filtered = filterTracks(currentTracks, val);
//       initTracksRendering(filtered, audioTracksContainer);
//       // paginate(filtered, 10, audioTracksContainer);
//       player.setTracks(filtered);
//     },
//     onClear: () => {
//       initTracksRendering(currentTracks, audioTracksContainer);
//       // paginate(currentTracks, 10, audioTracksContainer);
//       player.setTracks(currentTracks);
//     },
//   });
//   mount(headerSearch, search);

//   // --- Избранное ---
//   const favoritesBtn = new Button({
//     text: "Избранное",
//     className: ["btn", "btn__style", "btn--favorites"],
//     icon: createIcon("icon-note", 20, 20, "icon-note"),
//     iconPosition: "left",
//   });

//   favoritesBtn.el.addEventListener("click", async () => {
//     const rawFavoriteTracks = await getFavorites();
//     const favoriteTracks = await addedTracks(rawFavoriteTracks, favorites);

//     currentTracks = favoriteTracks; // переключаем контекст поиска
//     initTracksRendering(currentTracks, audioTracksContainer, true);
//     // paginate(currentTracks, 10, audioTracksContainer, true);
//     player.setTracks(currentTracks);
//   });

//   // --- Все треки ---
//   const audioBtn = new Button({
//     text: "Аудиокомпозиции",
//     className: ["btn", "btn__style", "btn--audio"],
//     icon: createIcon("icon-note", 20, 20, "icon-note"),
//     iconPosition: "left",
//   });

//   audioBtn.el.addEventListener("click", async () => {
//     const updatedFavorites: Track[] = await getFavorites();
//     const favIds = updatedFavorites.map((t) => t.id);

//     const updatedTracks = await addedTracks(rawTracks, favIds);

//     currentTracks = updatedTracks; // переключаем контекст поиска
//     initTracksRendering(currentTracks, audioTracksContainer);
//     // paginate(currentTracks, 10, audioTracksContainer);
//     player.setTracks(currentTracks);
//   });

//   mount(audioAside, favoritesBtn);
//   mount(audioAside, audioBtn);
//   mount(audioAside, trackCardContainer);

//   // --- Таблица ---
//   const tableContainer = createTableElement();
//   mount(audioTracksContainer, tableContainer);
//   initTracksRendering(currentTracks, audioTracksContainer);
//   // paginate(currentTracks, 10, audioTracksContainer);

//   // --- Аудиоплеер ---
//   player.mount(audioPlayerContainer);
//   player.setTracks(currentTracks);

//   return page;
// }
