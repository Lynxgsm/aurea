import { useEffect, useState } from "react";

type IsValid = (item: string) => boolean;

function read(key: string, isValid: IsValid): string[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(stored) ? stored.filter((item) => typeof item === "string" && isValid(item)) : [];
  } catch {
    return [];
  }
}

export function useStoredList(key: string, isValid: IsValid) {
  const [list, setList] = useState(() => read(key, isValid));
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch {
      // Storage can be full or blocked: the list then lasts until the page closes.
    }
  }, [key, list]);
  return [list, setList] as const;
}
