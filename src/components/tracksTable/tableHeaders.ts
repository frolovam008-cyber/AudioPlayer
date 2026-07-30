import { el } from "redom";
import createIcon from "../../helpers/createIcon";

export function createTableHeader(): HTMLTableRowElement {
  const clockSvg = createIcon("icon-clock", 16, 16, "track__icon");
  const calendarSvg = createIcon("icon-calendar", 16, 16, "track__icon");

  const headerRow = el(
    "tr.audio__header-row",
    el("th.audio__header", el("div.audio__header-content", "№")),
    el("th.audio__header", el("div.audio__header-content", "Название")),
    el("th.audio__header", el("div.audio__header-content", "Альбом")),
    el("th.audio__header", el("div.audio__header-content", clockSvg)),
    el("th.audio__header", el("div.audio__header-content", calendarSvg))
  );

  return headerRow as HTMLTableRowElement;
}
