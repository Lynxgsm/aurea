import { LARGE_TEXT_CONTRAST, TEXT_CONTRAST } from "../../lib/contrast";
import { formatContrast } from "../../lib/format";
import type { Palette, Role } from "../../lib/palette";
import { checkPairs, GOOD_SCORE, scorePalette } from "../../lib/readability";
import { m } from "../../paraglide/messages";
import { ROLE_NAMES } from "../roleNames";
import { ScoreRing } from "./ScoreRing";

const STYLES: Record<Role, { background: string; text: string }> = {
  main: { background: "bg-main", text: "text-main" },
  accent: { background: "bg-accent", text: "text-accent" },
  light: { background: "bg-light", text: "text-light" },
  dark: { background: "bg-dark", text: "text-dark" },
};

function usage(ratio: number) {
  if (ratio >= TEXT_CONTRAST) return m.usage_text();
  if (ratio >= LARGE_TEXT_CONTRAST) return m.usage_large();
  return m.usage_decor();
}

function verdict(score: number) {
  if (score >= GOOD_SCORE) return m.verdict_excellent();
  if (score >= 6) return m.verdict_good();
  if (score >= 4) return m.verdict_average();
  return m.verdict_poor();
}

export function Readability({ palette }: { palette: Palette }) {
  const pairs = checkPairs(palette);
  const readable = pairs.filter(({ ratio }) => ratio >= TEXT_CONTRAST).length;
  const score = scorePalette(pairs);
  const vibrating = pairs.filter(({ vibrates }) => vibrates).length;

  return (
    <section id="readability" className="mt-20 scroll-mt-8">
      <h2 className="text-3xl font-bold tracking-tight">{m.readability_title()}</h2>
      <div className="mt-6 flex items-center gap-6">
        <ScoreRing score={score} />
        <div>
          <p className="text-2xl leading-tight font-bold">{verdict(score)}</p>
          <p className="mt-2 max-w-[65ch] text-lg text-soft">
            <strong className="text-ink">{m.readability_pairs({ count: readable, total: pairs.length })}</strong>{" "}
            {m.readability_suits({ count: readable })}{" "}
            {vibrating ? m.readability_vibrating({ count: vibrating }) : m.readability_calm()}
          </p>
        </div>
      </div>
      <details className="mt-6">
        <summary className="w-fit cursor-pointer text-lg font-bold">
          {m.readability_show({ total: pairs.length })}
        </summary>
        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3">
          {pairs.map(({ background, text, ratio, vibrates }) => (
            <li key={`${background}-${text}`} className="group">
              <div
                aria-hidden
                className={`flex h-28 items-center justify-center rounded-xl ${STYLES[background].background}`}
              >
                <span
                  className={`text-6xl font-bold transition-[scale] duration-500 ease-spring group-hover:scale-125 ${STYLES[text].text}`}
                >
                  Aa
                </span>
              </div>
              <p className="mt-3 text-2xl leading-none font-bold tabular-nums">{formatContrast(ratio)}</p>
              <p className="mt-2 text-sm font-semibold">
                {m.readability_pair({ background: ROLE_NAMES[background](), text: ROLE_NAMES[text]().toLowerCase() })}
              </p>
              <p className="mt-0.5 text-sm text-soft">{usage(ratio)}</p>
              {vibrates && <p className="pop mt-1 text-sm font-semibold text-danger">{m.readability_strains()}</p>}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[75ch] text-sm text-soft">{m.readability_method()}</p>
      </details>
    </section>
  );
}
