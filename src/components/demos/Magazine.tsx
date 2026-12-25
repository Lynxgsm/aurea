import { useState } from "react";
import { m } from "../../paraglide/messages";

export function Magazine() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div className="grid bg-surface text-ink @2xl:min-h-[600px] @2xl:grid-cols-[618fr_382fr]">
      <article className="flex flex-col justify-between gap-10 p-6 @lg:p-10">
        <p className="text-xl font-bold">La Traverse</p>
        <div
          aria-hidden
          className="relative h-44 overflow-hidden rounded-xl bg-linear-to-t from-accent via-light to-main dark:from-main dark:via-dark dark:to-dark @lg:h-52"
        >
          <div className="absolute bottom-6 left-[61.8%] size-28 -translate-x-1/2 rounded-full bg-linear-to-b from-white to-accent" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-dark to-main dark:to-dark [clip-path:polygon(0_45%,14%_45%,14%_15%,30%_15%,30%_60%,48%_60%,48%_0,58%_0,58%_40%,78%_40%,78%_70%,90%_70%,90%_25%,100%_25%,100%_100%,0_100%)]" />
        </div>
        <div>
          <h3 className="isolate max-w-[17ch] text-4xl leading-[1.2] font-bold tracking-tight @lg:text-5xl @4xl:text-6xl">
            {m.magazine_title()}{" "}
            <mark className="relative -z-1 rounded-xl bg-accent box-decoration-clone px-2 text-on-accent">
              {m.magazine_title_end()}
            </mark>
          </h3>
          <div className="mt-8 gap-8 text-lg leading-relaxed text-soft @4xl:columns-2">
            <p>{m.magazine_first()}</p>
            <p className="mt-4 @4xl:mt-0">{m.magazine_second()}</p>
          </div>
        </div>
      </article>

      <div className="grid @2xl:grid-rows-[618fr_382fr]">
        <blockquote className="flex flex-col justify-between gap-8 bg-main p-6 text-on-main @lg:p-10">
          <p className="text-3xl leading-tight font-bold tracking-tight text-balance">{m.magazine_quote()}</p>
          <footer>{m.magazine_author()}</footer>
        </blockquote>
        <form
          className="flex flex-col justify-center gap-3 bg-light p-6 text-on-light dark:bg-dark dark:text-on-dark @lg:p-10"
          onSubmit={(event) => {
            event.preventDefault();
            setSubscribed(true);
          }}
        >
          {subscribed ? (
            <p role="status" className="pop text-2xl font-bold">
              {m.magazine_thanks()}
            </p>
          ) : (
            <>
              <label htmlFor="newsletter" className="text-lg font-bold">
                {m.magazine_label()}
              </label>
              <input
                id="newsletter"
                type="email"
                required
                placeholder={m.magazine_email()}
                className="h-12 w-full rounded-xl bg-surface px-4 text-ink placeholder:text-soft focus-visible:outline-current"
              />
              <button
                type="submit"
                className="cursor-pointer self-start rounded-xl bg-dark px-6 py-3 font-bold text-on-dark dark:bg-light dark:text-on-light transition-[scale] duration-400 ease-spring hover:scale-105 focus-visible:outline-current active:scale-95"
              >
                {m.magazine_subscribe()}
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
