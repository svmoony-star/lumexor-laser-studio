import { createFileRoute } from "@tanstack/react-router";
import after1 from "@/assets/result-13.webp.asset.json";
import after6 from "@/assets/result-16.webp.asset.json";
import { Booking } from "@/components/site/Booking";
import { Faq } from "@/components/site/Faq";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { businessJsonLd, faqJsonLd, pageHead } from "@/lib/seo";
import { BROWS, CTA } from "@/lib/site-content";

export const Route = createFileRoute("/premahvane-na-vezhdi")({
  head: () =>
    pageHead({
      path: "/premahvane-na-vezhdi",
      title: BROWS.metaTitle,
      description: BROWS.metaDescription,
      graph: [businessJsonLd(), faqJsonLd(BROWS.faq)],
    }),
  component: BrowsPage,
});

const PHOTOS = [
  { url: after6.url, caption: "Преди и след 6 сеанса" },
  { url: after1.url, caption: "Преди и след 1 сеанс" },
];

function BrowsPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-6xl px-5 py-12 md:py-20">
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <div className="min-w-0">
              <h1 className="text-[clamp(1.6rem,3.4vw,2.6rem)] font-medium leading-[1.15]">
                {BROWS.title}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{BROWS.text}</p>
              <dl className="mt-8 border-t">
                {BROWS.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 border-b py-4"
                  >
                    <dt className="text-muted-foreground">{fact.label}</dt>
                    <dd className="font-display text-xl font-medium">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href="#booking"
                className="mt-8 inline-flex rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                {CTA}
              </a>
            </div>
            <div className="grid min-w-0 gap-6 self-start">
              {PHOTOS.map((photo) => (
                <figure key={photo.url}>
                  <img
                    src={photo.url}
                    alt={`Премахване на вежди с лазер: ${photo.caption.toLowerCase()}`}
                    width={900}
                    height={900}
                    className="aspect-square w-full rounded-2xl border object-cover"
                  />
                  <figcaption className="mt-2 text-muted-foreground">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <div className="border-t">
          <Faq title="Въпроси за премахване на вежди" items={BROWS.faq} />
        </div>
        <Booking initialService="brows" />
      </main>
      <SiteFooter />
    </div>
  );
}
