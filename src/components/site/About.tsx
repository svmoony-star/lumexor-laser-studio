import atWork from "@/assets/vitaliy-at-work.webp.asset.json";
import { ABOUT, APPROACH } from "@/lib/site-content";

export function About() {
  return (
    <section id="about" className="scroll-mt-16 border-t">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-16">
          <div className="overflow-hidden rounded-3xl border">
            <img
              src={atWork.url}
              alt="Виталий Швец по време на процедура"
              width={812}
              height={650}
              loading="lazy"
              className="aspect-[5/4] w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <h2 className="text-2xl font-medium leading-tight sm:text-3xl">Виталий Швец</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{ABOUT.text}</p>
            <dl className="mt-8 border-t">
              {ABOUT.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 border-b py-4"
                >
                  <dt className="text-muted-foreground">{fact.label}</dt>
                  <dd className="font-display text-xl font-medium sm:text-2xl">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <ul className="mt-14 grid gap-8 md:grid-cols-3">
          {APPROACH.map((item) => (
            <li key={item.title}>
              <h3 className="font-sans text-lg font-semibold tracking-normal">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
