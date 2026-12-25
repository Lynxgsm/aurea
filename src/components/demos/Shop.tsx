import { useState } from "react";

const SHADES = [
  { name: "Principale", fill: "from-main" },
  { name: "Accent", fill: "from-accent" },
  { name: "Sombre", fill: "from-dark" },
];

export function Shop() {
  const [shade, setShade] = useState(0);
  const [lit, setLit] = useState(true);
  const [cart, setCart] = useState(0);

  return (
    <div className="grid bg-light text-on-light @2xl:min-h-[600px] @2xl:grid-cols-[618fr_382fr]">
      <button
        type="button"
        aria-pressed={lit}
        aria-label="Allumer la lampe"
        onClick={() => setLit(!lit)}
        className="group relative flex min-h-[380px] bg-linear-to-b from-light from-30% to-accent cursor-pointer items-end justify-center overflow-hidden focus-visible:-outline-offset-6 focus-visible:outline-current"
      >
        <span className="absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-b from-main to-dark" />
        <span className="relative mb-[12%] flex w-52 flex-col items-center transition-[rotate] duration-700 ease-spring group-hover:-rotate-3 @lg:w-64">
          <span
            className={`relative z-1 aspect-2/1 w-full rounded-t-full bg-linear-to-b to-light from-40% ${SHADES[shade]!.fill}`}
          />
          <span
            className={`absolute top-1/3 h-2/3 w-[170%] origin-top bg-linear-to-b from-white to-white/20 transition-[opacity,scale] duration-500 [clip-path:polygon(30%_0,70%_0,100%_100%,0_100%)] ${
              lit ? "opacity-70" : "scale-x-50 opacity-0"
            }`}
          />
          <span className="relative h-36 w-3 bg-dark @lg:h-44" />
          <span className="relative h-5 w-32 rounded-t-full bg-dark" />
        </span>
      </button>

      <div className="flex flex-col justify-between gap-10 bg-white p-6 text-ink @lg:p-10">
        <div className="flex items-center justify-between gap-4 text-lg font-bold">
          <span>Maison Lueur</span>
          <span key={cart} role="status" className="pop rounded-xl bg-accent px-3 py-1 text-base text-on-accent">
            Panier : {cart}
          </span>
        </div>
        <div>
          <h3 className="text-4xl leading-none font-bold tracking-tight @lg:text-5xl">Lampe Pavot</h3>
          <p className="mt-4 max-w-[36ch] text-lg text-soft">
            Un dôme en métal laqué, une lumière douce. Touchez-la pour l’allumer.
          </p>
          <p className="mt-5 text-3xl font-bold">128 €</p>
          <div role="group" aria-label="Couleur de l’abat-jour" className="mt-6 flex gap-3">
            {SHADES.map(({ name, fill }, index) => (
              <button
                key={name}
                type="button"
                aria-label={name}
                aria-pressed={index === shade}
                onClick={() => setShade(index)}
                className={`size-11 cursor-pointer rounded-full border-4 border-white ring-2 transition-[scale] duration-400 ease-spring hover:scale-110 active:scale-90 bg-linear-to-b to-light from-40% ${fill} ${
                  index === shade ? "ring-ink" : "ring-soft/25"
                }`}
              />
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setCart(cart + 1)}
          className="cursor-pointer rounded-xl bg-main px-6 py-4 text-lg font-bold text-on-main transition-[scale] duration-400 ease-spring hover:scale-103 active:scale-96"
        >
          Ajouter au panier
        </button>
      </div>
    </div>
  );
}
