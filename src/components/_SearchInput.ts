import { el } from "redom";
import type { SearchInputProps } from "../types/SearchInput";

export class SearchInput {
  el: HTMLDivElement;
  input: HTMLInputElement;
  clearBtn: HTMLButtonElement;

  private onInput?: (value: string) => void;

  constructor({
    placeholder = "Поиск...",
    value = "",
    onInput,
    onClear,
  }: SearchInputProps) {
    this.onInput = onInput;

    this.input = el("input.header__search-input", {
      type: "text",
      placeholder,
      value,

      oninput: () => {
        this.onInput?.(this.input.value);
      },
    }) as HTMLInputElement;

    this.input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.clear(onClear);
      }
    });

    this.clearBtn = el(
      "button.btn__style.btn--clear",
      {
        onclick: () => this.clear(onClear),
      },
      "×"
    ) as HTMLButtonElement;

    this.el = el(
      ".header__search-wrapper",
      this.input,
      this.clearBtn
    ) as HTMLDivElement;
  }

  clear(onClear?: () => void) {
    this.input.value = "";

    //  ВАЖНО: сбрасываем store state тоже
    this.onInput?.("");

    onClear?.();

    this.input.focus();
  }

  getValue(): string {
    return this.input.value;
  }

  setValue(value: string) {
    this.input.value = value;
  }
}