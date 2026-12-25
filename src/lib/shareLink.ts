import { type Color, parseColor, toHex } from "./color";

const URL_KEY = "color";
// Links shared before the address was in English.
const OLD_URL_KEY = "couleur";

export function colorFromUrl() {
  const params = new URLSearchParams(location.search);
  return parseColor(params.get(URL_KEY) ?? params.get(OLD_URL_KEY) ?? "");
}

export function linkTo(color: Color) {
  const url = new URL(location.href);
  url.hash = "";
  url.searchParams.delete(OLD_URL_KEY);
  url.searchParams.set(URL_KEY, toHex(color).slice(1));
  return url.href;
}
