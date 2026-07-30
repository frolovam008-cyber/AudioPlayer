import { el, mount } from "redom";
import initAuth from "../../api/auth/initAuth";
import { createLogo } from "../../helpers/createLogo";
import { SearchInput } from "../../components/_SearchInput";
import { mountMany } from "../../helpers/mountMany";
import type { createAppStore } from "../../store/appStore";


export async function createHeader(store: ReturnType<typeof createAppStore>) {
  const header = el("header.header__container");

  const logoLink = el("a.header__logo-link");
  const searchWrap = el("div.header__search");
  const userLink = el("a.header__user") as HTMLAnchorElement;

  mount(logoLink, createLogo());

  // --- user ---
  const user = await initAuth();

  const avatar = el("img.header__user-avatar", {
    src: user.avatar || "/default-avatar.png",
  });

  const name = el("span.header__user-name", user.name || "Гость");

  userLink.href = "#/profile";
  mountMany(userLink, avatar, name);
  

  const search = new SearchInput({
  placeholder: "Искать трек...",

  onInput: (value) => {
    store.setSearchQuery(value);
  },

  onClear: () => {
    store.setSearchQuery("");
  },
});
  mount(searchWrap, search);

  mountMany(header, logoLink, searchWrap, userLink);


  return {
    el: header,
    search, // ← пробрасываем наружу
  };
}