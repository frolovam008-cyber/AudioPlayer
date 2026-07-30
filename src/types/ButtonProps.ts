export interface ButtonProps {
  text?: string;
  onClick?: (e: MouseEvent) => void;
  className?: string | string[]; //  можно и строку, и массив
  styles?: Partial<CSSStyleDeclaration>;
  icon?: SVGSVGElement;
  iconPosition?: 'left' | 'right';
}