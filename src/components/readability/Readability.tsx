import { LARGE_TEXT_CONTRAST, TEXT_CONTRAST } from "../../lib/contrast";
import { formatContrast } from "../../lib/format";
import type { Palette, Role } from "../../lib/palette";
import { checkPairs, GOOD_SCORE, scorePalette } from "../../lib/readability";
import { ROLE_NAMES } from "../roleNames";
import { ScoreRing } from "./ScoreRing";

const STYLES: Record<Role, { background: string; text: string }> = {
  main: { background: "bg-main", text: "text-main" },
  accent: { background: "bg-accent", text: "text-accent" },
  light: { background: "bg-light", text: "text-light" },
  dark: { background: "bg-dark", text: "text-dark" },
};

function usage(ratio: number) {
  if (ratio >= TEXT_CONTRAST) return "Lisible pour tous les textes";
  if (ratio >= LARGE_TEXT_CONTRAST) return "Gros titres et icônes seulement";
  return "Pas pour du texte, décor seulement";
}

function verdict(score: number) {
  if (score >= GOOD_SCORE) return "Excellente palette";
  if (score >= 6) return "Bonne palette";
  if (score >= 4) return "Palette moyenne";
  return "Palette difficile à lire";
}

export function Readability({ palette }: { palette: Palette }) {
  const pairs = checkPairs(palette);
  const readable = pairs.filter(({ ratio }) => ratio >= TEXT_CONTRAST).length;
  const score = scorePalette(pairs);
  const vibrating = pairs.filter(({ vibrates }) => vibrates).length;

  return (
    <section id="lisibilite" className="mt-20 scroll-mt-8">
      <h2 className="text-3xl font-bold tracking-tight">Lisibilité de votre palette</h2>
      <div className="mt-6 flex items-center gap-6">
        <ScoreRing score={score} />
        <div>
          <p className="text-2xl leading-tight font-bold">{verdict(score)}</p>
          <p className="mt-2 max-w-[65ch] text-lg text-soft">
            <strong className="text-ink">
              {readable} {readable > 1 ? "associations" : "association"} sur {pairs.length}
            </strong>{" "}
            {readable > 1 ? "conviennent" : "convient"} à tous les textes.{" "}
            {vibrating === 0
              ? "Aucune ne fatigue les yeux."
              : `${vibrating} ${vibrating > 1 ? "risquent" : "risque"} de fatiguer les yeux : évitez de coller ces couleurs, ou séparez-les par du blanc.`}
          </p>
        </div>
      </div>
      <details className="mt-6">
        <summary className="w-fit cursor-pointer text-lg font-bold">Voir les {pairs.length} associations</summary>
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
                {ROLE_NAMES[background]} et {ROLE_NAMES[text].toLowerCase()}
              </p>
              <p className="mt-0.5 text-sm text-soft">{usage(ratio)}</p>
              {vibrates && <p className="pop mt-1 text-sm font-semibold text-red-900">Fatigue les yeux côte à côte</p>}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[75ch] text-sm text-soft">
          Le chiffre est le contraste entre les deux couleurs, de 1 à 21. La norme d’accessibilité WCAG demande 4,5 pour
          les textes et 3 pour les gros titres. La note atteint 10 quand quatre associations sont lisibles, le maximum
          possible avec cette méthode. Elle baisse de 15 % par alerte de fatigue visuelle, qui est une estimation.
        </p>
      </details>
    </section>
  );
}
