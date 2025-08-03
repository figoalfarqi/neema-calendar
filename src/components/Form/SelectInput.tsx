import { ChevronDown } from "lucide-react";
import { forwardRef } from "react";

type SelectInputProps = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { value: string; label: string }[];
  disabled?: boolean;
  className?: string;
  placeholder?: string;
  name?: string;
  autoFocus?: boolean;
} & React.SelectHTMLAttributes<HTMLSelectElement>;

export const SelectInput = forwardRef<HTMLSelectElement, SelectInputProps>(
  (
    {
      value,
      onChange,
      options,
      disabled = false,
      className = "",
      placeholder,
      name,
      autoFocus = false,
      ...props
    },
    ref
  ) => {
    const baseClasses = "border border-gray-400 w-full px-3 py-2 rounded transition-all";
    const focusClasses = "focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500";
    const disabledClasses = "bg-gray-100 cursor-not-allowed";
    
    const combinedClasses = `${baseClasses} ${focusClasses} ${
      disabled ? disabledClasses : "bg-white"
    } ${className}`;

    return (
      <div className="relative w-full">
        <select
          ref={ref}
          value={value}
          onChange={onChange}
          disabled={disabled}
          name={name}
          autoFocus={autoFocus}
          className={`${combinedClasses} appearance-none pr-8`}
          {...props}
        >
          {placeholder && (
            <option value="" disabled hidden>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <ChevronDown className={`h-4 w-4 ${disabled ? "text-gray-400" : "text-gray-500"}`} />
        </div>
      </div>
    );
  }
);