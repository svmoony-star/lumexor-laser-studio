import { ArrowRight } from "lucide-react";
import portrait from "@/assets/vitaliy-portrait.webp.asset.json";

const FACTS = [
  { value: "8+3", label: "години опит" },
  { value: "Pico", label: "лазер от ново поколение" },
  { value: "0 €", label: "консултация и тестов импулс" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-center md:pb-24 md:pt-20">
        <div className="min-w-0">
          <p className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            Pico лазер · Пловдив
          </p>
          <h1 className="text-[clamp(1.7rem,4.2vw,3.25rem)] font-medium leading-[1.12]">
            Безопасно лазерно премахване на{" "}
            <span className="text-primary">татуировки и перманентен грим</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Заличаване на татуировки без белези и възстановяване на кожата след неуспешни опити в
            Пловдив.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#booking"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Безплатна консултация и тест
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center rounded-full border border-input px-6 py-3.5 font-semibold transition-colors hover:bg-accent"
            >
              Виж резултати
            </a>
          </div>
          <dl className="mt-12 grid grid-cols-3 gap-4 border-t pt-7">
            {FACTS.map((fact) => (
              <div key={fact.label} className="min-w-0">
                <dt className="sr-only">{fact.label}</dt>
                <dd>
                  <span className="block font-display text-xl font-medium sm:text-2xl">
                    {fact.value}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-muted-foreground sm:text-sm">
                    {fact.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative">
          <div className="overflow-hidden rounded-3xl border">
            <img
              src={portrait.url}
              alt="Виталий Швец с лазерния апарат"
              width={1080}
              height={864}
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover object-[70%_center]"
            />
          </div>
          <div className="laser-line absolute -left-10 -right-10 top-[58%]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
