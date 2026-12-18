"use client";

import { ChevronDown } from "lucide-react";
import { fieldClass } from "@/components/auth/field-styles";
import type { FieldAriaProps } from "@/components/auth/FormField";
import { cn } from "cn";

interface SelectControlProps {
  id: string;
  value: string;
  placeholder: string;
  options: readonly string[];
  isDark: boolean;
  hasError?: boolean;
  disabled?: boolean;
  onChange: (value: string) => void;
  aria?: FieldAriaProps;
}

/** Themed native select with a custom chevron (matches the Hero search card). */
export function SelectControl({
  id,
  value,
  placeholder,
  options,
  isDark,
  hasError = false,
  disabled = false,
  onChange,
  aria,
}: SelectControlProps) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        disabled={disabled}
        required
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          fieldClass(isDark, hasError),
          "cursor-pointer appearance-none pr-10",
          disabled && "cursor-not-allowed opacity-60",
        )}
        {...aria}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <ChevronDown
        size={17}
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  );
}
