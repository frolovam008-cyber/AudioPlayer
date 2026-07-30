import { el } from "redom";
import { createTableHeader } from "./tableHeaders";

export function createTableElement() {
  const table = el("table", { class: "audio__table" });

  const thead = el(
    "thead",
    { class: "audio__thead" },
    createTableHeader()
  );

  const tbody = el("tbody", { class: "audio__tbody" });

  table.append(thead, tbody);

  return {
    table,
    tbody,
  };
}