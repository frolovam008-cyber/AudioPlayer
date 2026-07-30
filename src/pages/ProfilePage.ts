import { el } from "redom";
import "../style.scss";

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
    avatar:"/assets/images/profile/marina.jpg",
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
