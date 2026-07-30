export interface SearchInputProps {
  placeholder?: string;
  value?: string;
  onInput?: (value: string) => void;
  onClear?: () => void;
}