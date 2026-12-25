import { useEffect, useState } from "react";
import { m } from "../paraglide/messages";
import { getLocale, type Locale, setLocale } from "../paraglide/runtime";

/** Used once, in App: its new state renders every message again, without the page reload that Paraglide does. */
export function useLocale() {
  const [locale, setCurrent] = useState(getLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = m.page_title();
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute("content", m.page_description());
  }, [locale]);

  const change = (next: Locale) => {
    setLocale(next, { reload: false });
    setCurrent(next);
  };
  return [locale, change] as const;
}
