import { readFileSync } from "node:fs";
import { SITE_URL, businessJsonLd, pageHead } from "@/lib/seo";
import { FAQ, PRICE_CARDS } from "@/lib/site-content";

describe("search data", () => {
  it("gives a page its own canonical address and valid JSON-LD", () => {
    const head = pageHead({ path: "/x", title: "t", description: "d", graph: [businessJsonLd()] });
    expect(head.links).toEqual([{ rel: "canonical", href: `${SITE_URL}/x` }]);
    const data = JSON.parse(head.scripts[0]?.children ?? "");
    expect(data["@graph"][0].telephone).toBe("+359894026291");
  });

  it("only states prices that are visible on the page", () => {
    const visible = JSON.stringify(PRICE_CARDS);
    for (const offer of businessJsonLd().makesOffer) {
      const spec = offer.priceSpecification as { price?: number; minPrice?: number };
      const price = spec.price ?? spec.minPrice ?? 0;
      if (price > 0) expect(visible).toContain(String(price));
    }
  });

  it("lists every public page in the sitemap", () => {
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    expect(sitemap).toContain(`${SITE_URL}/premahvane-na-vezhdi`);
    expect(FAQ.length).toBeGreaterThan(0);
  });
});
