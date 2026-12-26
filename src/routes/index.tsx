import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/About";
import { Booking } from "@/components/site/Booking";
import { Faq } from "@/components/site/Faq";
import { Gallery } from "@/components/site/Gallery";
import { Hero } from "@/components/site/Hero";
import { Prices } from "@/components/site/Prices";
import { Situations } from "@/components/site/Situations";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SITE_URL, businessJsonLd, faqJsonLd, pageHead } from "@/lib/seo";
import { FAQ } from "@/lib/site-content";

const TITLE = "Лазерно премахване на татуировки в Пловдив, цени от 40 € | Lumexor";
const DESCRIPTION =
  "Премахване на татуировки и перманентен грим с Nd:YAG лазер в Пловдив. Безплатна консултация и тест, цени от 40 € за сеанс. Виталий Швец.";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      path: "/",
      title: TITLE,
      description: DESCRIPTION,
      graph: [
        { "@type": "WebSite", name: "Lumexor", url: `${SITE_URL}/`, inLanguage: "bg" },
        businessJsonLd(),
        faqJsonLd(FAQ),
      ],
    }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Hero />
        <Situations />
        <Gallery />
        <About />
        <Prices />
        <Faq
          title="Често задавани въпроси"
          text="Всичко, което трябва да знаете за лазерното премахване в Пловдив"
          items={FAQ}
        />
        <Booking />
      </main>
      <SiteFooter />
    </div>
  );
}
