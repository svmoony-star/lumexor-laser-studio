import { SITUATIONS } from "@/lib/site-content";

export function Situations() {
  return (
    <section className="border-t">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className="text-2xl font-medium leading-tight sm:text-3xl">С какво идват при мен</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SITUATIONS.map((item) => (
            <li key={item.title} className="rounded-2xl border bg-card p-6">
              <h3 className="font-sans text-lg font-semibold leading-snug tracking-normal">
                {item.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
