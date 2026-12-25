import { useState } from "react";

export function Magazine() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div className="grid bg-white text-ink @2xl:min-h-[600px] @2xl:grid-cols-[618fr_382fr]">
      <article className="flex flex-col justify-between gap-10 p-6 @lg:p-10">
        <p className="text-xl font-bold">La Traverse</p>
        <div
          aria-hidden
          className="relative h-44 overflow-hidden rounded-xl bg-linear-to-t from-accent via-light to-main @lg:h-52"
        >
          <div className="absolute bottom-6 left-[61.8%] size-28 -translate-x-1/2 rounded-full bg-linear-to-b from-white to-accent" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-dark to-main [clip-path:polygon(0_45%,14%_45%,14%_15%,30%_15%,30%_60%,48%_60%,48%_0,58%_0,58%_40%,78%_40%,78%_70%,90%_70%,90%_25%,100%_25%,100%_100%,0_100%)]" />
        </div>
        <div>
          <h3 className="isolate max-w-[17ch] text-4xl leading-[1.2] font-bold tracking-tight @lg:text-5xl @4xl:text-6xl">
            Les jardins qui poussent{" "}
            <mark className="relative -z-1 rounded-xl bg-accent box-decoration-clone px-2 text-on-accent">
              sur les toits
            </mark>
          </h3>
          <div className="mt-8 gap-8 text-lg leading-relaxed text-soft @4xl:columns-2">
            <p>
              À six heures, Maëlle Rostan monte déjà les huit étages avec ses arrosoirs. En bas, la ville dort encore.
              En haut, les tomates prennent le premier soleil.
            </p>
            <p className="mt-4 @4xl:mt-0">
              Il y a quatre ans, il n’y avait ici que du gravier et des antennes. Aujourd’hui, tout l’immeuble se
              partage la récolte du dimanche.
            </p>
          </div>
        </div>
      </article>

      <div className="grid @2xl:grid-rows-[618fr_382fr]">
        <blockquote className="flex flex-col justify-between gap-8 bg-main p-6 text-on-main @lg:p-10">
          <p className="text-3xl leading-tight font-bold tracking-tight text-balance">
            « On est venus pour les légumes, on est restés pour les voisins. »
          </p>
          <footer>Maëlle Rostan, jardinière</footer>
        </blockquote>
        <form
          className="flex flex-col justify-center gap-3 bg-light p-6 text-on-light @lg:p-10"
          onSubmit={(event) => {
            event.preventDefault();
            setSubscribed(true);
          }}
        >
          {subscribed ? (
            <p role="status" className="pop text-2xl font-bold">
              Merci, à dimanche !
            </p>
          ) : (
            <>
              <label htmlFor="newsletter" className="text-lg font-bold">
                Recevoir la lettre du dimanche
              </label>
              <input
                id="newsletter"
                type="email"
                required
                placeholder="vous@exemple.fr"
                className="h-12 w-full rounded-xl bg-white px-4 text-ink placeholder:text-soft focus-visible:outline-current"
              />
              <button
                type="submit"
                className="cursor-pointer self-start rounded-xl bg-dark px-6 py-3 font-bold text-on-dark transition-[scale] duration-400 ease-spring hover:scale-105 focus-visible:outline-current active:scale-95"
              >
                S’inscrire
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
