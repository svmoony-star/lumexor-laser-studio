import atWork from "@/assets/vitaliy-at-work.webp.asset.json";
import { APPROACH } from "@/lib/site-content";

export function About() {
  return (
    <section id="about" className="scroll-mt-16 border-t">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:gap-16 md:py-28">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">За мен</p>
          <h2 className="mt-4 text-2xl font-medium leading-tight sm:text-3xl">
            Експертен подход към всяка кожа
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              Казвам се Виталий Швец. Моят{" "}
              <strong className="font-semibold text-foreground">
                8-годишен опит в татуирането
              </strong>{" "}
              ми дава перфектно разбиране за как пигментът влиза в кожата, на каква дълбочина е
              разположен и как се държи във времето.
            </p>
            <p>
              Вече{" "}
              <strong className="font-semibold text-foreground">
                3 години се занимавам тясно с лазерно премахване
              </strong>
              , като се специализирам в безопасни, предвидими и чисти резултати.
            </p>
          </div>
          <div className="mt-10 overflow-hidden rounded-3xl border">
            <img
              src={atWork.url}
              alt="Виталий Швец по време на процедура"
              width={812}
              height={650}
              loading="lazy"
              className="aspect-[5/4] w-full object-cover"
            />
          </div>
        </div>
        <ol className="min-w-0 self-center">
          {APPROACH.map((item, index) => (
            <li key={item.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 border-b py-7 first:pt-0 last:border-b-0">
              <span className="font-display text-sm text-primary">0{index + 1}</span>
              <div>
                <h3 className="text-lg font-medium">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
