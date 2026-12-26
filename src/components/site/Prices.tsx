import { Check } from "lucide-react";
import { CTA, PRICE_CARDS } from "@/lib/site-content";
import { cn } from "@/lib/utils";

export function Prices() {
  return (
    <section id="prices" className="scroll-mt-16 bg-paper text-paper-foreground">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className="text-2xl font-medium leading-tight sm:text-3xl">Цени</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-paper-muted">
          Между сеансите минават минимум 2 месеца, затова плащате веднъж на два месеца, а не всяка
          седмица. Консултацията и тестът са безплатни.
        </p>
        <ul className="mt-10 grid gap-5 lg:grid-cols-3">
          {PRICE_CARDS.map((card) => (
            <li
              key={card.title}
              className={cn(
                "flex flex-col rounded-3xl p-7",
                card.featured
                  ? "bg-paper-foreground text-paper"
                  : "border border-paper-foreground/20",
              )}
            >
              <h3 className="font-sans text-lg font-semibold tracking-normal">{card.title}</h3>
              <p
                className={cn(
                  "mt-4 font-display text-4xl font-medium",
                  card.featured && "text-primary",
                )}
              >
                {card.price}
              </p>
              <p className={cn("mt-1", card.featured ? "text-paper/75" : "text-paper-muted")}>
                {card.unit}
              </p>
              <ul className="mt-6 space-y-3">
                {card.items.map((item) => (
                  <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                    <Check className="mt-1 size-4" aria-hidden="true" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              {card.href ? (
                <a href={card.href} className="mt-6 font-semibold underline underline-offset-4">
                  Повече за премахването на вежди
                </a>
              ) : null}
            </li>
          ))}
        </ul>
        <a
          href="#booking"
          className="mt-10 inline-flex rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {CTA}
        </a>
      </div>
    </section>
  );
}
