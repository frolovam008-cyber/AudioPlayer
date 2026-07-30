import "./style.scss";
import { mount } from "redom";
import { HomePage } from "./pages/HomePage";
import { ProfilePage } from "./pages/ProfilePage";

export const app = document.getElementById("app")!;

type Route = () => Promise<HTMLElement>;

const routes: Record<string, Route> = {
  "#/": HomePage,
  "#/profile": ProfilePage,
};

async function renderRoute() {
  const hash = location.hash || "#/";
  const route = routes[hash] || HomePage;

  app.innerHTML = "";

  const page = await route();
  mount(app, page);
}

// init
renderRoute();

// router
window.addEventListener("hashchange", renderRoute);

// import "./style.scss";
// import { mount } from "redom";
// import { HomePage } from "./pages/HomePage";
// import { ProfilePage } from "./pages/ProfilePage";

// export const app = document.getElementById("app")!;

// async function renderRoute() {
//   // очистим app
//   while (app.firstChild) app.removeChild(app.firstChild);

//   switch (location.hash) {
//     case "#/profile":
//       mount(app, await ProfilePage());
//       break;

//       case "":
//     case "#/":
//     default:
//       mount(app, await HomePage());
//       break;
//   }
// }

// // при загрузке
// renderRoute();

// // при смене hash
// window.addEventListener("hashchange", renderRoute);

