import { el } from "redom";
import { createTableHeader } from "./tableHeaders";

export const table = el("table", { class: "audio__table" });
export const thead = el(
  "thead",
  { class: "audio__thead" },
  createTableHeader()
);
export const tbody = el("tbody", { class: "audio__tbody" });

export function createTableElement() {
  table.append(thead, tbody);
  return table
}
