export type InputType = "text" | "password" | "number";

export interface InputProps {
  type?: InputType;
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  clearable?: boolean;
  disabled?: boolean;
  error?: string;
}
