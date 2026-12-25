import { useEffect, useState } from "react";
import { m } from "../paraglide/messages";

const MESSAGE_MS = 1400;

/** Copies text, and keeps a short result message for the target that was copied. */
export function useCopy<Target extends string>() {
  const [result, setResult] = useState<{ target: Target; message: string } | null>(null);

  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(null), MESSAGE_MS);
    return () => clearTimeout(timer);
  }, [result]);

  return {
    message: result?.message,
    messageFor: (target: Target) => (result?.target === target ? result.message : null),
    copy: (target: Target, text: string) =>
      navigator.clipboard.writeText(text).then(
        () => setResult({ target, message: m.copy_done() }),
        () => setResult({ target, message: m.copy_failed() }),
      ),
  };
}
