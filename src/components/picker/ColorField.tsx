import { useId, useState } from "react";
import { type Color, parseColor } from "../../lib/color";
import { m } from "../../paraglide/messages";

export function ColorField({
  label,
  color,
  format,
  example,
  onChange,
}: {
  label: string;
  color: Color;
  format: (color: Color) => string;
  example: string;
  onChange: (color: Color) => void;
}) {
  const id = useId();
  const [draft, setDraft] = useState<{ text: string; color: Color } | null>(null);
  const [focused, setFocused] = useState(false);
  // The draft lapses as soon as another control changes the color.
  const text = draft?.color === color ? draft.text : format(color);
  const invalid = !focused && !parseColor(text);

  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        value={text}
        spellCheck={false}
        autoComplete="off"
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-error` : undefined}
        onFocus={() => setFocused(true)}
        onBlur={() => {
          setFocused(false);
          if (parseColor(text)) setDraft(null);
        }}
        onChange={(event) => {
          const parsed = parseColor(event.target.value);
          setDraft({ text: event.target.value, color: parsed ?? color });
          if (parsed) onChange(parsed);
        }}
        className={`mt-1 h-12 w-full rounded-xl border-2 bg-surface px-3 font-medium tabular-nums transition-colors ${
          invalid ? "shake border-danger" : "border-soft/50 hover:border-ink"
        }`}
      />
      {invalid && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-danger">
          {m.field_error({ example })}
        </p>
      )}
    </div>
  );
}
