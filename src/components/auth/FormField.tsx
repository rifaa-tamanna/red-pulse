"use client";

import type { ReactNode } from "react";
import { CircleX } from "lucide-react";
import { cn } from "cn";

export interface FieldAriaProps {
  "aria-describedby"?: string;
  /** `true` when the field has an error, `undefined` otherwise. */
  "aria-invalid"?: boolean;
}

interface FormFieldProps {
  id: string;
  label: ReactNode;
  error?: string;
  hint?: ReactNode;
  required?: boolean;
  labelHidden?: boolean;
  labelSuffix?: ReactNode;
  className?: string;
  children: ReactNode | ((aria: FieldAriaProps) => ReactNode);
}

/**
 * Accessible labelled form field with optional hint and inline error.
 * Pass a render function to receive the aria attributes for the control.
 */
export function FormField({
  id,
  label,
  error,
  hint,
  required,
  labelHidden,
  labelSuffix,
  className,
  children,
}: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  const aria: FieldAriaProps = {
    "aria-describedby": describedBy,
    "aria-invalid": error ? true : undefined,
  };

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between gap-3">
        <label
          htmlFor={id}
          className={cn(
            "flex items-center gap-1 text-sm font-semibold text-foreground",
            labelHidden && "sr-only",
          )}
        >
          {label}
          {required && (
            <span aria-hidden="true" className="text-destructive">
              *
            </span>
          )}
        </label>
        {labelSuffix}
      </div>

      {typeof children === "function" ? children(aria) : children}

      {hint && (
        <p id={hintId} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}

      {error && <FieldError id={errorId} message={error} />}
    </div>
  );
}

/** Inline error message with an icon (role="alert" for screen readers). */
export function FieldError({
  id,
  message,
  className,
}: {
  id?: string;
  message: string;
  className?: string;
}) {
  return (
    <p
      id={id}
      role="alert"
      className={cn(
        "flex items-start gap-1.5 text-xs font-medium text-destructive",
        className,
      )}
    >
      <CircleX size={13} aria-hidden="true" className="mt-0.5 shrink-0" />
      {message}
    </p>
  );
}
