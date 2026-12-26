import { Instagram, Phone } from "lucide-react";
import { CONTACT, CTA, NAV } from "@/lib/site-content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="/" className="flex shrink-0 items-center gap-2.5">
          <img src="/favicon.svg" alt="" width={32} height={32} className="size-8" />
          <span className="font-display text-base font-medium tracking-wide">LUMEXOR</span>
        </a>
        <nav aria-label="Основна навигация" className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={CONTACT.instagramHref}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="hidden size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground sm:flex"
          >
            <Instagram className="size-5" />
          </a>
          <a
            href={CONTACT.phoneHref}
            aria-label="Обади се"
            className="flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
          >
            <Phone className="size-5" />
          </a>
          <a
            href="#booking"
            className="whitespace-nowrap rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <span className="sm:hidden">Безплатен тест</span>
            <span className="hidden sm:inline">{CTA}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
