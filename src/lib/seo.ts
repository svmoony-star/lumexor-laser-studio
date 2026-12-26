import { CONTACT } from "./site-content";

export const SITE_URL = "https://lumexor.bg";
const BUSINESS_ID = `${SITE_URL}/#business`;

type Question = { readonly q: string; readonly a: string };
type Offer = { name: string; price: number; from?: boolean };

const OFFERS: Offer[] = [
  { name: "Безплатна консултация и тестов импулс", price: 0 },
  { name: "Лазерно премахване на малка татуировка, един сеанс", price: 40, from: true },
  {
    name: "Лазерно премахване на средна или голяма татуировка, един сеанс",
    price: 100,
    from: true,
  },
  { name: "Премахване на вежди и микроблейдинг с лазер, един сеанс", price: 60 },
  { name: "Лазерно премахване на очна линия, един сеанс", price: 75 },
  { name: "Работа с белези и стрии, един сеанс", price: 40, from: true },
  { name: "Пакет „До чиста кожа“ за татуировки до 5x5 см", price: 320 },
];

/** Facts for search engines. The owner is a private master working inside a tattoo studio, not a studio. Keep in step with the visible prices. */
export function businessJsonLd() {
  return {
    "@type": "HealthAndBeautyBusiness",
    "@id": BUSINESS_ID,
    name: "Lumexor",
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/og.jpg`,
    description:
      "Лазерно премахване на татуировки и перманентен грим с Nd:YAG лазер в Пловдив. Частен майстор Виталий Швец.",
    telephone: CONTACT.phoneHref.replace("tel:", ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: "ул. Барикадите 6",
      addressLocality: "Пловдив",
      addressCountry: "BG",
    },
    hasMap: CONTACT.mapHref,
    areaServed: { "@type": "City", name: "Пловдив" },
    priceRange: "40–320 €",
    currenciesAccepted: "EUR",
    founder: { "@type": "Person", name: "Виталий Швец" },
    sameAs: [CONTACT.instagramHref],
    makesOffer: OFFERS.map((offer) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: offer.name },
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "EUR",
        ...(offer.from ? { minPrice: offer.price } : { price: offer.price }),
      },
    })),
  };
}

export function faqJsonLd(questions: readonly Question[]) {
  return {
    "@type": "FAQPage",
    mainEntity: questions.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function pageHead(page: {
  path: string;
  title: string;
  description: string;
  graph: object[];
}) {
  const url = SITE_URL + page.path;
  return {
    meta: [
      { title: page.title },
      { name: "description", content: page.description },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: "bg_BG" },
      { property: "og:site_name", content: "Lumexor" },
      { property: "og:image", content: `${SITE_URL}/og.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({ "@context": "https://schema.org", "@graph": page.graph }),
      },
    ],
  };
}
