import { forwardRef } from "react";

type TextInputProps = {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  autoFocus?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>;

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      value = "",
      onChange,
      placeholder,
      className = "",
      disabled = false,
      autoFocus = false,
      ...props
    },
    ref
  ) => {
    const baseClasses = "border border-gray-400 w-full px-3 py-2 rounded transition-all";
    const focusClasses =
      "focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500";
    const disabledClasses = "bg-gray-100 cursor-not-allowed";
    const combinedClasses = `${baseClasses} ${focusClasses} ${
      disabled ? disabledClasses : "bg-white"
    } ${className}`;

    return (
      <input
        ref={ref}
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={combinedClasses}
        disabled={disabled}
        autoFocus={autoFocus}
        {...props}
      />
    );
  }
);
