import type { Locale } from "../paraglide/runtime";

export function LanguageButton({ locale, onChange }: { locale: Locale; onChange: (locale: Locale) => void }) {
  const other = locale === "fr" ? "en" : "fr";

  return (
    <button
      type="button"
      lang={other}
      onClick={() => onChange(other)}
      className="h-10 cursor-pointer rounded-xl bg-surface px-4 font-semibold transition-[scale] duration-400 ease-spring hover:scale-105 active:scale-95 sm:-my-1.5"
    >
      {other === "en" ? "English" : "Français"}
    </button>
  );
}
