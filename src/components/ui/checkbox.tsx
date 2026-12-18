import { Check } from "lucide-react"
import { cn } from "cn"

/**
 * RedPulse checkbox — an accessible native input with a themed
 * check indicator built on the existing design tokens.
 * `className` styles the input, `wrapperClassName` styles the wrapper.
 */
function Checkbox({
  className,
  wrapperClassName,
  ...props
}: React.ComponentProps<"input"> & { wrapperClassName?: string }) {
  return (
    <span
      data-slot="checkbox-wrapper"
      className={cn(
        "relative inline-flex size-4 shrink-0 items-center justify-center align-middle",
        wrapperClassName
      )}
    >
      <input
        type="checkbox"
        data-slot="checkbox"
        className={cn(
          "peer size-4 cursor-pointer appearance-none rounded-[5px] border border-input bg-background transition-all outline-none",
          "focus-visible:ring-3 focus-visible:ring-ring/50",
          "checked:border-primary checked:bg-primary",
          "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
      <Check
        aria-hidden="true"
        strokeWidth={3.5}
        className="pointer-events-none absolute size-3 text-primary-foreground opacity-0 transition-opacity peer-checked:opacity-100"
      />
    </span>
  )
}

export { Checkbox }
