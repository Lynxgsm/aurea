import { useEffect } from "react";
import { type Color, parseColor, toHex } from "../lib/color";
import { linkTo } from "../lib/shareLink";
import { useStoredList } from "./useStoredList";

const RECENT_LIMIT = 8;
const SETTLE_MS = 700;

const isColor = (text: string) => parseColor(text) !== null;

export function useSavedColors(color: Color) {
  const [favorites, setFavorites] = useStoredList("palettes-enregistrees", isColor);
  const [recents, setRecents] = useStoredList("palettes-recentes", isColor);
  const hex = toHex(color);

  // Waits for the color to settle: a drag would flood the list, and Safari limits replaceState calls.
  useEffect(() => {
    const timer = setTimeout(() => {
      history.replaceState(null, "", linkTo(color));
      setRecents((list) => [hex, ...list.filter((other) => other !== hex)].slice(0, RECENT_LIMIT));
    }, SETTLE_MS);
    return () => clearTimeout(timer);
  }, [hex, color, setRecents]);

  return {
    favorites,
    recents: recents.filter((other) => other !== hex && !favorites.includes(other)),
    isFavorite: favorites.includes(hex),
    toggleFavorite: () =>
      setFavorites((list) => (list.includes(hex) ? list.filter((other) => other !== hex) : [hex, ...list])),
  };
}
