import { useState } from "react";
import { m } from "../../paraglide/messages";
import { Application } from "./Application";
import { Festival } from "./Festival";
import { Magazine } from "./Magazine";
import { Shop } from "./Shop";

const DEMOS = [
  { name: m.demo_festival, Demo: Festival },
  { name: m.demo_shop, Demo: Shop },
  { name: m.demo_application, Demo: Application },
  { name: m.demo_magazine, Demo: Magazine },
];

export function SitePreview({ hue }: { hue: number }) {
  const [selected, setSelected] = useState(0);
  const { Demo } = DEMOS[selected]!;

  return (
    <>
      <div role="group" aria-label={m.demos_label()} className="mt-5 flex flex-wrap gap-2">
        {DEMOS.map(({ name }, index) => (
          <button
            key={name()}
            type="button"
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
            className={`cursor-pointer rounded-xl px-4 py-2.5 font-semibold transition-[scale] duration-400 ease-spring active:scale-95 ${
              index === selected ? "bg-ink text-paper" : "bg-surface hover:scale-105"
            }`}
          >
            {name()}
          </button>
        ))}
      </div>
      <div key={selected} className="pop @container mt-5 overflow-hidden rounded-xl">
        <Demo hue={hue} />
      </div>
    </>
  );
}
