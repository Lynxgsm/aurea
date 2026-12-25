import { useState } from "react";

const NIGHTS = [
  {
    day: "Jeudi",
    artist: "Solène Kerbrat Trio",
    detail: "Piano, contrebasse et balais, sur la péniche amarrée au quai nord.",
  },
  {
    day: "Vendredi",
    artist: "Les Frères Andrian",
    detail: "Guitares de Tananarive et rythmes ternaires, sous la halle.",
  },
  {
    day: "Samedi",
    artist: "Grand Orchestre du Canal",
    detail: "Dix-sept musiciens pour finir, et la piste reste ouverte jusqu’à deux heures.",
  },
];

const LIGHT = "bg-linear-to-br from-light to-main";
const ACCENT = "bg-linear-to-br from-accent to-light";
const DARK = "bg-linear-to-br from-dark to-main";
const SHAPES = [
  `${LIGHT} rounded-tl-full`,
  `${ACCENT} rounded-full`,
  `${DARK} rounded-br-full`,
  `${LIGHT} rounded-t-full`,
  `${DARK} rounded-tr-full`,
  `${LIGHT} rounded-bl-full`,
  `${ACCENT} rounded-tl-full`,
  `${DARK} rounded-full`,
  `${ACCENT} rounded-b-full`,
  `${DARK} rounded-tl-full`,
  `${LIGHT} rounded-full`,
  `${ACCENT} rounded-br-full`,
];

export function Festival({ hue }: { hue: number }) {
  const [night, setNight] = useState(0);
  const [booked, setBooked] = useState<number[]>([]);
  const current = NIGHTS[night]!;
  const isBooked = booked.includes(night);
  const quarterTurns = Math.round(hue / 30);

  return (
    <>
      <div className="grid bg-main text-on-main @2xl:grid-cols-[618fr_382fr]">
        <div className="flex flex-col justify-between gap-14 p-6 @lg:p-10">
          <p className="text-xl font-bold">Contretemps</p>
          <div>
            <h3 className="max-w-[14ch] text-4xl leading-none font-bold tracking-tight text-balance @lg:text-5xl @4xl:text-6xl">
              Trois nuits de jazz au bord du canal
            </h3>
            <p className="mt-5 max-w-[42ch] text-lg">
              Concerts en plein air, du jeudi au samedi. Venez à vélo, repartez en rythme.
            </p>
          </div>
        </div>
        <div aria-hidden className="grid grid-cols-4 self-center @2xl:grid-cols-3">
          {SHAPES.map((shape, index) => (
            <div
              key={shape}
              className="aspect-square transition-transform duration-700 ease-spring hover:scale-80"
              style={{ transitionDelay: `${index * 25}ms` }}
            >
              <div
                className={`size-full transition-[rotate] duration-700 ease-spring ${shape}`}
                style={{ rotate: `${quarterTurns * (index % 2 ? 90 : -90)}deg`, transitionDelay: `${index * 25}ms` }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="grid bg-light text-on-light @2xl:grid-cols-[382fr_618fr]">
        <div role="group" aria-label="Choisir une soirée" className="flex flex-col p-3 @lg:p-6">
          {NIGHTS.map(({ day }, index) => (
            <button
              key={day}
              type="button"
              aria-pressed={index === night}
              onClick={() => setNight(index)}
              className={`cursor-pointer rounded-xl px-4 py-3 text-left text-2xl font-bold transition-[translate] duration-500 ease-spring focus-visible:outline-current ${
                index === night ? "bg-dark text-on-dark" : "hover:translate-x-2"
              }`}
            >
              {day}
            </button>
          ))}
        </div>
        <div className="flex flex-col items-start justify-between gap-6 bg-dark p-6 text-on-dark @lg:p-10">
          <div key={night} className="pop">
            <h4 className="text-3xl font-bold tracking-tight">{current.artist}</h4>
            <p className="mt-3 max-w-[46ch] text-lg">{current.detail}</p>
          </div>
          <button
            type="button"
            aria-pressed={isBooked}
            onClick={() => setBooked(isBooked ? booked.filter((n) => n !== night) : [...booked, night])}
            className="cursor-pointer rounded-xl bg-accent px-6 py-3 text-lg font-bold text-on-accent transition-[scale] duration-400 ease-spring hover:scale-105 focus-visible:outline-current active:scale-95"
          >
            <span key={String(isBooked)} className="pop block">
              {isBooked ? "Place réservée" : "Réserver"}
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
