import type { InputHTMLAttributes } from "react";

type CheckboxProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export function Checkbox({ label, error, id, ...props }: CheckboxProps) {
  const checkboxId = id ?? props.name;

  return (
    <div className="space-y-1">
      <div className="flex items-start gap-2">
        <input
          id={checkboxId}
          type="checkbox"
          className="mt-1 h-4 w-4 rounded border border-brand-900/25 text-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          {...props}
        />
        <label
          htmlFor={checkboxId}
          className="text-xs text-neutral-600"
        >
          {label}
        </label>
      </div>
      {error && (
        <p className="text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}


