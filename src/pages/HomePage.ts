import "../style.scss";
import "virtual:svg-icons-register";

import { el, mount } from "redom";

import { createHeader } from "../app/layout/createHeader";
import { createMain } from "../app/layout/createMain";
import { createFooter } from "../app/layout/createFooter";
import { createAppStore } from "../store/appStore";

export async function HomePage() {
  const page = el("div.page.container");
  
  const store = createAppStore();

  const header = await createHeader(store);
  const footer = createFooter();

  // 👉 передаём footer внутрь main
  const main = await createMain({ footer, store });

  mount(page, header);
  mount(page, main);
  mount(page, footer.el);

  return page;
}