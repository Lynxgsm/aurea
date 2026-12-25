import { getLocale } from "../paraglide/runtime";

export const formatNumber = (value: number, options?: Intl.NumberFormatOptions) =>
  value.toLocaleString(getLocale(), { maximumFractionDigits: 1, ...options });

export const formatPercent = (ratio: number) => formatNumber(ratio, { style: "percent", maximumFractionDigits: 0 });

// Rounds down so that 4.46 never reads as a passing 4.5.
export const formatContrast = (ratio: number) => formatNumber(Math.floor(ratio * 10) / 10);

/** Monday to Sunday, capitalized. */
export const weekdays = () =>
  Array.from({ length: 7 }, (_, index) => {
    const name = new Date(2024, 0, 1 + index).toLocaleDateString(getLocale(), { weekday: "long" });
    return name[0]!.toUpperCase() + name.slice(1);
  });
