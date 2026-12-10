import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/About";
import { Booking } from "@/components/site/Booking";
import { Faq } from "@/components/site/Faq";
import { Gallery } from "@/components/site/Gallery";
import { Hero } from "@/components/site/Hero";
import { Prices } from "@/components/site/Prices";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

const TITLE = "Лазерно премахване на татуировки Пловдив | Заличаване & Цени | Lumexor";
const DESCRIPTION =
  "Пълно премахване на татуировки с Pico лазер и заличаване на перманентен грим в Пловдив. Без белези. Експерт Виталий Швец.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
        <About />
        <Gallery />
        <Prices />
        <Faq />
        <Booking />
      </main>
      <SiteFooter />
    </div>
  );
}
