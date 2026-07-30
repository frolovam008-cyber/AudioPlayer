import { el, mount } from "redom";

export function createFooter() {
  const footer = el("footer.footer");
  const playerContainer = el("div.footer__player-container");

  mount(footer, playerContainer);

  return {
    el: footer,
    playerContainer,
  };
}
