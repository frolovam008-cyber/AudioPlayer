import "./style.scss";
import "virtual:svg-icons-register";

import { createTableElement } from "../src/typescript/components/createTableElement";
import { mount } from "redom";
import getTracks from "./typescript/api/getTracks";
import { addedTracks } from "./typescript/components/getTacksAdded";
import { register } from "./typescript/api/register";
import { login } from "./typescript/api/login";
import renderTracks from "./typescript/components/renderTracks";
import paginate from "./typescript/components/paginate";
import { Button } from "./typescript/components/_Button";
import { SearchInput } from "./typescript/components/_SearchInput";
import createIcon from "./typescript/components/createIcon";
import player from "./typescript/components/_AudioPlayer";

window.addEventListener("DOMContentLoaded", async () => {
  const headerSearch = document.querySelector(".header__search");
  const headerLogoLink = document.querySelector(".header__logo-link");
  const audioAside = document.querySelector(".audio__aside");
  const audioTracksContainer = document.querySelector(".audio__track");
  const audioPlayerContainer = document.querySelector(".audio__player");

  // --- Логотип ---
  const logo = createIcon("icon-logo", 150, 50, "icon-logo");
  if (headerLogoLink) mount(headerLogoLink, logo);

  // --- Поиск ---
  const search = new SearchInput({
    placeholder: "Искать трек...",
    onInput: (val) => console.log("Ввод:", val),
    onClear: () => console.log("Очищено"),
  });
  if (headerSearch) mount(headerSearch, search);

  // --- Кнопки ---
  if (audioAside) {
    const favoritesBtn = new Button({
      text: "Избранное",
      className: ["btn", "btn--favorites"],
      icon: createIcon("icon-note", 20, 20, "icon-note"),
      iconPosition: "left",
    });
    const audioBtn = new Button({
      text: "Аудиокомпозиции",
      className: ["btn", "btn--audio"],
      icon: createIcon("icon-note", 20, 20, "icon-note"),
      iconPosition: "left",
    });
    mount(audioAside, favoritesBtn);
    mount(audioAside, audioBtn);
  }

  // --- Таблица треков ---
  if (audioTracksContainer) mount(audioTracksContainer, createTableElement());

  // --- Авторизация ---
  async function initAuth() {
    try {
      let token = localStorage.getItem("token");
      if (!token) {
        await register("testuser", "securepassword");
        token = await login("testuser", "securepassword");
      }
    } catch (err) {
      console.error(err);
    }
  }
  await initAuth();

  // --- Загрузка треков ---
  if (!audioTracksContainer) return;

  const rawTracks = await getTracks();
  const tracks = await addedTracks(rawTracks);

  // --- Пагинация ---
  paginate(tracks, 10, audioTracksContainer); // 10 треков на страницу

  // --- Аудиоплеер ---
  if (audioPlayerContainer) player.mount(audioPlayerContainer);
  player.setTracks(tracks);
});