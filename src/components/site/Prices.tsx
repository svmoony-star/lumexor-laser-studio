import { PACKAGE, PRICES } from "@/lib/site-content";

export function Prices() {
  return (
    <section id="prices" className="scroll-mt-16 bg-paper text-paper-foreground">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-paper-muted">
              Цени
            </p>
            <h2 className="mt-4 text-2xl font-medium leading-tight sm:text-3xl">
              Цена за премахване
            </h2>
            <p className="mt-6 leading-relaxed text-paper-muted">
              <strong className="font-semibold text-paper-foreground">Важно да знаете:</strong>{" "}
              Лазерното премахване е процес. Процедурите се провеждат с интервал от{" "}
              <strong className="font-semibold text-paper-foreground">6 до 8 седмици</strong>, за да
              може лимфната система безопасно да изведе разбития пигмент. Това означава, че
              заплащате за една сесия веднъж на близо два месеца, а не всяка седмица.
            </p>
          </div>
          <div className="min-w-0">
            <ul>
              {PRICES.map((item) => (
                <li
                  key={item.title}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 border-b border-paper-foreground/15 py-5 first:pt-0"
                >
                  <div className="min-w-0">
                    <h3 className="font-sans text-lg font-semibold tracking-normal">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-paper-muted">{item.note}</p>
                  </div>
                  <p className="shrink-0 font-display text-lg font-medium">{item.price}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-3xl bg-paper-foreground p-7 text-paper sm:p-8">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
                <h3 className="text-lg font-medium sm:text-xl">{PACKAGE.title}</h3>
                <p className="shrink-0 font-display text-2xl font-medium text-primary">
                  {PACKAGE.price}
                </p>
              </div>
              <p className="mt-3 max-w-lg leading-relaxed text-paper/75">{PACKAGE.note}</p>
              <a
                href="#booking"
                className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Заяви безплатен преглед
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
