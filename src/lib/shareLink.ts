import { type Color, parseColor, toHex } from "./color";

const URL_KEY = "couleur";

export const colorFromUrl = () => parseColor(new URLSearchParams(location.search).get(URL_KEY) ?? "");

export function linkTo(color: Color) {
  const url = new URL(location.href);
  url.hash = "";
  url.searchParams.set(URL_KEY, toHex(color).slice(1));
  return url.href;
}
