import { useTheme } from "../hooks/useTheme";
import { m } from "../paraglide/messages";
import type { Locale } from "../paraglide/runtime";

const BUTTON =
  "h-10 cursor-pointer rounded-xl bg-surface font-semibold transition-[scale] duration-400 ease-spring hover:scale-105 active:scale-95";

export function DisplaySettings({
  locale,
  onLocaleChange,
}: {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}) {
  const { isDark, toggle } = useTheme();
  const themeLabel = isDark ? m.theme_to_light() : m.theme_to_dark();
  const other = locale === "fr" ? "en" : "fr";

  return (
    <div className="flex gap-2 sm:-my-1.5">
      <button type="button" lang={other} onClick={() => onLocaleChange(other)} className={`${BUTTON} px-4`}>
        {other === "en" ? "English" : "Français"}
      </button>
      <button
        type="button"
        aria-label={themeLabel}
        title={themeLabel}
        onClick={toggle}
        className={`${BUTTON} grid w-10 place-items-center`}
      >
        <svg
          key={String(isDark)}
          aria-hidden
          viewBox="0 0 24 24"
          className="pop size-5 fill-none stroke-current stroke-2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {isDark ? (
            <>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </>
          ) : (
            <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
          )}
        </svg>
      </button>
    </div>
  );
}
