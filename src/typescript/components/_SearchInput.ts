import { el } from "redom";
import type {SearchInputProps} from "../types/SearchInput"


export class SearchInput {
  el: HTMLDivElement;
  input: HTMLInputElement;
  clearBtn: HTMLButtonElement;

  constructor({ placeholder = "Поиск...", value = "", onInput, onClear }: SearchInputProps) {
    this.input = el("input.header__search-input", {
      type: "text",
      placeholder,
      value,
      oninput: () => onInput?.(this.input.value),
    }) as HTMLInputElement;

    this.clearBtn = el("button.btn__style.btn--clear", { onclick: () => this.clear(onClear) }, "×") as HTMLButtonElement;

    this.el = el(".header__search-wrapper", this.input, this.clearBtn) as HTMLDivElement;
  }

  clear(onClear?: () => void) {
    this.input.value = "";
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


