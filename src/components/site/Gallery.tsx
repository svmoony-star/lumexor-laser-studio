import { useState } from "react";
import { ChevronLeft, ChevronRight, Instagram } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { CONTACT } from "@/lib/site-content";

const modules = import.meta.glob<{ url: string }>("../../assets/result-*.webp.asset.json", {
  eager: true,
  import: "default",
});
const PHOTOS = Object.keys(modules)
  .sort()
  .flatMap((key) => {
    const asset = modules[key];
    return asset ? [asset.url] : [];
  });
const INITIAL = 8;

export function Gallery() {
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const visible = showAll ? PHOTOS : PHOTOS.slice(0, INITIAL);
  const step = (delta: number) =>
    setOpen((current) =>
      current === null ? current : (current + delta + PHOTOS.length) % PHOTOS.length,
    );
  const openUrl = open === null ? undefined : PHOTOS[open];

  return (
    <section id="gallery" className="scroll-mt-16 border-t">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Галерия</p>
            <h2 className="mt-4 text-2xl font-medium leading-tight sm:text-3xl">
              Резултати от процедурите
            </h2>
          </div>
          <a
            href={CONTACT.instagramHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            <Instagram className="size-4" />
            Виж повече в Instagram
          </a>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {visible.map((url, index) => (
            <li key={url}>
              <button
                type="button"
                onClick={() => setOpen(index)}
                aria-label={`Отвори резултат ${index + 1}`}
                className="group block w-full overflow-hidden rounded-2xl border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <img
                  src={url}
                  alt={`Резултат ${index + 1}`}
                  width={900}
                  height={900}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            </li>
          ))}
        </ul>
        {!showAll && PHOTOS.length > INITIAL ? (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="rounded-full border border-input px-6 py-3 font-semibold transition-colors hover:bg-accent"
            >
              Покажи всички {PHOTOS.length} резултата
            </button>
          </div>
        ) : null}
      </div>

      <Dialog open={open !== null} onOpenChange={(next) => !next && setOpen(null)}>
        <DialogContent className="max-w-[min(92vw,720px)] gap-3 p-3 sm:p-4">
          <DialogTitle className="sr-only">
            Резултат {open === null ? "" : open + 1}
          </DialogTitle>
          <DialogDescription className="sr-only">Снимка от галерията с резултати</DialogDescription>
          {openUrl ? (
            <img
              src={openUrl}
              alt={`Резултат ${(open ?? 0) + 1}`}
              width={900}
              height={900}
              className="aspect-square w-full rounded-lg object-cover"
            />
          ) : null}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Предишна снимка"
              className="flex size-11 items-center justify-center rounded-full border border-input transition-colors hover:bg-accent"
            >
              <ChevronLeft className="size-5" />
            </button>
            <span className="text-sm text-muted-foreground">
              {(open ?? 0) + 1} / {PHOTOS.length}
            </span>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Следваща снимка"
              className="flex size-11 items-center justify-center rounded-full border border-input transition-colors hover:bg-accent"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
