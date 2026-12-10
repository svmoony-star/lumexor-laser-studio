import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ } from "@/lib/site-content";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16 md:py-28">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Въпроси</p>
          <h2 className="mt-4 text-2xl font-medium leading-tight sm:text-3xl">
            Често задавани въпроси
          </h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Всичко, което трябва да знаете за лазерното премахване в Пловдив
          </p>
        </div>
        <Accordion type="single" collapsible className="min-w-0">
          {FAQ.map((item, index) => (
            <AccordionItem key={item.q} value={`q${index}`}>
              <AccordionTrigger className="gap-4 py-5 text-base font-semibold hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
