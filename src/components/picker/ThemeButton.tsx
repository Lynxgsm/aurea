import { m } from "../../paraglide/messages";
import { SunMoon } from "./SunMoon";

export function ThemeButton({
  isDark,
  onToggle,
  className,
}: {
  isDark: boolean;
  onToggle: () => void;
  className: string;
}) {
  const label = isDark ? m.theme_to_light() : m.theme_to_dark();

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onToggle}
      className={`cursor-pointer rounded-xl bg-surface transition-[scale] duration-400 ease-spring hover:scale-110 active:scale-90 ${className}`}
    >
      <SunMoon moon={!isDark} />
    </button>
  );
}
