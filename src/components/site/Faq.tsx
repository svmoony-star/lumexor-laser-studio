import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const INITIAL = 5;

type Props = {
  title: string;
  text?: string;
  items: readonly { readonly q: string; readonly a: string }[];
};

// Native <details>: every answer is in the served HTML, so search engines and AI
// assistants that do not run scripts can read it.
export function Faq({ title, text, items }: Props) {
  const [showAll, setShowAll] = useState(false);
  return (
    <section id="faq" className="scroll-mt-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16 md:py-24">
        <div className="min-w-0">
          <h2 className="text-2xl font-medium leading-tight sm:text-3xl">{title}</h2>
          {text ? <p className="mt-6 leading-relaxed text-muted-foreground">{text}</p> : null}
        </div>
        <div className="min-w-0">
          {items.map((item, index) => (
            <details
              key={item.q}
              className={cn("group border-b", !showAll && index >= INITIAL && "hidden")}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                <h3 className="font-sans text-base font-semibold tracking-normal">{item.q}</h3>
                <ChevronDown
                  className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-6 leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
          {showAll || items.length <= INITIAL ? null : (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="mt-8 rounded-full border border-input px-6 py-3 font-semibold transition-colors hover:bg-accent"
            >
              Още {items.length - INITIAL} въпроса
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
