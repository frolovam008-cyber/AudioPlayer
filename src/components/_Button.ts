import { el } from 'redom';
import type { ButtonProps } from '../types/ButtonProps';

export class Button {
  el: HTMLButtonElement;

  constructor({ text, onClick, className = '', styles = {}, icon, iconPosition = 'left' }: ButtonProps) {
    // если className — массив, склеиваем
    const classes = Array.isArray(className) ? className.join(' ') : className;

    this.el = el('button', { className: classes }) as HTMLButtonElement;

    if (icon && iconPosition === 'left') {
      this.el.append(icon);
    }

    if (text) {
      this.el.append(el('span', text));
    }

    if (icon && iconPosition === 'right') {
      this.el.append(icon);
    }

    if (styles) Object.assign(this.el.style, styles);
    if (onClick) this.el.addEventListener('click', onClick);
  }

  update(newText: string) {
    const span = this.el.querySelector('span');
    if (span) {
      span.textContent = newText;
    } else {
      this.el.append(el('span', newText));
    }
  }
}
