import { CONTACT } from "@/lib/site-content";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground">
        <p>
          <span className="font-display text-foreground">LUMEXOR</span> · {CONTACT.address}
        </p>
        <div className="flex flex-wrap gap-6">
          <a href="/premahvane-na-vezhdi" className="hover:text-foreground">
            Премахване на вежди
          </a>
          <a href={CONTACT.phoneHref} className="hover:text-foreground">
            {CONTACT.phoneDisplay}
          </a>
          <a
            href={CONTACT.instagramHref}
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground"
          >
            Instagram {CONTACT.instagramHandle}
          </a>
        </div>
      </div>
    </footer>
  );
}
