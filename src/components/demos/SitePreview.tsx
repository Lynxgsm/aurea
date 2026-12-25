import { useState } from "react";
import { Application } from "./Application";
import { Festival } from "./Festival";
import { Magazine } from "./Magazine";
import { Shop } from "./Shop";

const DEMOS = [
  { name: "Festival", Demo: Festival },
  { name: "Boutique", Demo: Shop },
  { name: "Application", Demo: Application },
  { name: "Magazine", Demo: Magazine },
];

export function SitePreview({ hue }: { hue: number }) {
  const [selected, setSelected] = useState(0);
  const { name, Demo } = DEMOS[selected]!;

  return (
    <>
      <div role="group" aria-label="Choisir un site d’exemple" className="mt-5 flex flex-wrap gap-2">
        {DEMOS.map((demo, index) => (
          <button
            key={demo.name}
            type="button"
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
            className={`cursor-pointer rounded-xl px-4 py-2.5 font-semibold transition-[scale] duration-400 ease-spring active:scale-95 ${
              index === selected ? "bg-ink text-paper" : "bg-white hover:scale-105"
            }`}
          >
            {demo.name}
          </button>
        ))}
      </div>
      <div key={name} className="pop @container mt-5 overflow-hidden rounded-xl">
        <Demo hue={hue} />
      </div>
    </>
  );
}
