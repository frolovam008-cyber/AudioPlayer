// import "../../style.scss";
// import "virtual:svg-icons-register";
// import { el, mount } from "redom";

// // утилита для декодирования JWT
// function parseJwt(token: string) {
//   try {
//     const base64Url = token.split(".")[1];
//     const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
//     return JSON.parse(atob(base64));
//   } catch (e) {
//     return null;
//   }
// }

// export function ProfilePage() {
//   const token = localStorage.getItem("token");
//   let username = "Гость";
//   let avatar = "/default-avatar.png";

//   if (token) {
//     const decoded = parseJwt(token);
//     username = decoded?.username || "Неизвестный пользователь";
//     avatar = decoded?.avatar || "/default-avatar.png";
//   }

//   // === базовые контейнеры ===
//   const page = el("div.page.container");

//   const header = el("header.header__container");
//   const main = el("main.main");
//   const footer = el("footer.footer");

//   const headerLogoLink = el("a.header__logo-link", "🎵 MyApp");
//   const headerSearch = el("div.header__search");

//   // блок пользователя в header
//   const headerUser = el("div.header__user", [
//     el("img.header__user-avatar", { src: avatar, alt: username }),
//     el("span.header__user-name", username),
//     el("button.header__logout", "Выйти"),
//   ]);

//   const audioPlayerContainer = el("div.footer__player-container");

//   // === собираем шапку ===
//   mount(header, headerLogoLink);
//   mount(header, headerSearch);
//   mount(header, headerUser);

//   // === контент профиля ===
//   const profileContent = el("div.profile", [
//     el("h1", "Личный кабинет"),
//     el("p", `Добро пожаловать, ${username}`),
//   ]);
//   mount(main, profileContent);

//   // === подвал ===
//   mount(footer, audioPlayerContainer);

//   // === общий контейнер ===
//   mount(page, header);
//   mount(page, main);
//   mount(page, footer);

//   // === обработчик выхода ===
//   const logoutBtn = headerUser.querySelector(".header__logout");
//   if (logoutBtn) {
//     logoutBtn.addEventListener("click", () => {
//       localStorage.removeItem("token");
//       location.hash = "/"; // редирект на главную
//     });
//   }

//   return page;
// }
import { el } from "redom";
import "../../style.scss";

interface IUser {
  id: number;
  username: string;
  email: string;
  avatar: string;
}

export async function ProfilePage(): Promise<HTMLElement> {
  // существующий пользователь
  const user: IUser = {
    id: 1,
    username: "user1",
    email: "user1@example.com",
    avatar: "https://via.placeholder.com/160?text=Avatar",
  };

  const page = el("div.profile-page", [
     el("div.container", [
    el("h1", "Профиль пользователя"),

    el("div.profile-card", [
      el("img.profile-avatar", {
        src: user.avatar,
        alt: "Аватар пользователя",
      }),

      el("div.profile-info", [
        el("p", ["Имя: ", el("strong", user.username)]),
        el("p", ["Email: ", el("strong", user.email)]),
        el("p", ["ID: ", el("strong", String(user.id))]),
      ]),
    ]),

    el("a.back-btn", { href: "#/" }, "← На главную"),
  ])]);

  return page;
}
