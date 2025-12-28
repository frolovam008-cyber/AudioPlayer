import "./style.scss";
import { mount } from "redom";
import { HomePage } from "../src/typescript/pages/HomePage";
import { ProfilePage } from "../src/typescript/pages/ProfilePage";
import { UMgamePage } from "../src/typescript/pages/UMgamePage";

export const app = document.getElementById("app")!;

async function renderRoute() {
  // очистим app
  while (app.firstChild) app.removeChild(app.firstChild);

  switch (location.hash) {
    case "#/profile":
      mount(app, await ProfilePage());
      break;

    case "#/umgame":
      mount(app, UMgamePage());
      break;

    case "":
    case "#/":
    default:
      mount(app, await HomePage());
      break;
  }
}

// при загрузке
renderRoute();

// при смене hash
window.addEventListener("hashchange", renderRoute);

