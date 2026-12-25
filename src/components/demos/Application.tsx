import { useState } from "react";

const DAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
const WEEKS = [
  { name: "Cette semaine", km: [5.2, 3.8, 7.4, 4.1, 6.3, 11.6, 8.2] },
  { name: "Semaine passée", km: [4.4, 6.1, 2.9, 5.7, 3.2, 9.3, 6.8] },
];
const LONGEST = 12;

const km = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export function Application() {
  const [week, setWeek] = useState(0);
  const [day, setDay] = useState(5);
  const runs = WEEKS[week]!.km;

  return (
    <div className="grid bg-dark text-on-dark @2xl:min-h-[600px] @2xl:grid-cols-[382fr_618fr]">
      <div className="flex flex-col justify-between gap-10 p-6 @lg:p-10">
        <p className="text-xl font-bold">Foulée</p>
        <div>
          <h3 className="text-2xl font-bold">{DAYS[day]}</h3>
          <p key={`${week}-${day}`} className="pop text-7xl leading-none font-bold tracking-tight tabular-nums">
            {km.format(runs[day]!)}
            <span className="text-3xl"> km</span>
          </p>
          <p className="mt-5 text-lg">{km.format(runs.reduce((total, run) => total + run))} km sur la semaine</p>
        </div>
        <div role="group" aria-label="Choisir une semaine" className="flex flex-wrap gap-2">
          {WEEKS.map(({ name }, index) => (
            <button
              key={name}
              type="button"
              aria-pressed={index === week}
              onClick={() => setWeek(index)}
              className={`cursor-pointer rounded-xl px-4 py-2.5 font-semibold transition-[scale] duration-400 ease-spring focus-visible:outline-current active:scale-95 ${
                index === week ? "bg-light text-on-light" : "hover:scale-105"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div
        role="group"
        aria-label="Kilomètres par jour"
        className="grid h-[340px] grid-cols-7 gap-2 p-6 pt-0 @lg:gap-3 @lg:p-10 @2xl:h-full"
      >
        {DAYS.map((name, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={index === day}
            aria-label={`${name}, ${km.format(runs[index]!)} km`}
            onClick={() => setDay(index)}
            className="group flex h-full min-w-0 cursor-pointer flex-col items-center gap-3 focus-visible:outline-current"
          >
            <span className="flex w-full grow items-end">
              <span className="rise size-full" style={{ animationDelay: `${index * 60}ms` }}>
                <span
                  className={`block size-full origin-bottom rounded-xl transition-[clip-path] duration-700 ease-spring ${
                    index === day
                      ? "bg-linear-to-t from-main to-accent to-60%"
                      : "bg-linear-to-t from-main/30 to-main to-60%"
                  }`}
                  style={{ clipPath: `inset(${100 - (runs[index]! / LONGEST) * 100}% 0 0 0 round 12px)` }}
                />
              </span>
            </span>
            <span aria-hidden className={index === day ? "font-bold" : ""}>
              {name[0]}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
