import { CASES } from "@/lib/site-content";
import { cn } from "@/lib/utils";

const photos = import.meta.glob<string>("../../assets/cases/*.webp", {
  eager: true,
  import: "default",
  query: "?url",
});

function Photo({ name, label, date, alt }: Record<"name" | "label" | "date" | "alt", string>) {
  return (
    <div className="min-w-0 bg-card">
      <img
        src={photos[`../../assets/cases/${name}.webp`]}
        alt={alt}
        width={640}
        height={800}
        loading="lazy"
        className="aspect-[4/5] w-full object-cover"
      />
      <p className="px-3 py-2.5 text-sm leading-snug">
        <span className="block font-semibold">{label}</span>
        <span className="text-muted-foreground">{date}</span>
      </p>
    </div>
  );
}

export function Cases({ limit }: { limit: number }) {
  return (
    <ul className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {CASES.map((item, index) => (
        <li key={item.key} className={cn("min-w-0", index >= limit && "hidden")}>
          <div className="grid grid-cols-2 gap-0.5 overflow-hidden rounded-2xl border">
            <Photo
              name={`${item.key}-before`}
              label="Преди"
              date={item.before}
              alt={`${item.title} преди лазерно премахване`}
            />
            <Photo
              name={`${item.key}-after`}
              label="Резултат"
              date={item.after}
              alt={`${item.title} след лазерно премахване`}
            />
          </div>
          <h3 className="mt-4 font-sans text-lg font-semibold tracking-normal">{item.title}</h3>
          <p className="mt-1 leading-relaxed text-muted-foreground">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
