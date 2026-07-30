import { mount, type RedomElement } from "redom";

export function mountMany(
  parent: RedomElement,
  ...children: RedomElement[]
) {
  children.forEach((child) => {
    mount(parent, child);
  });
}