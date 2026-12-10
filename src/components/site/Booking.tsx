import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, MapPin, Phone } from "lucide-react";
import { SERVICES, bookingSchema } from "@/lib/booking";
import { submitBooking } from "@/lib/booking.functions";
import { CONTACT } from "@/lib/site-content";

type FieldErrors = { name?: string; phone?: string };

const fieldClass =
  "mt-2 h-13 w-full rounded-xl border border-input bg-background px-4 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function Booking() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>(SERVICES[0].id);
  const [errors, setErrors] = useState<FieldErrors>({});
  const send = useServerFn(submitBooking);
  const mutation = useMutation({ mutationFn: send });
  const sent = mutation.data?.ok === true;
  const failed = mutation.isError || mutation.data?.ok === false;

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const parsed = bookingSchema.safeParse({ name, phone, service });
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        if (issue.path[0] === "name") next.name ??= issue.message;
        if (issue.path[0] === "phone") next.phone ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  return (
    <section id="booking" className="relative scroll-mt-16 border-t">
      <div className="laser-line absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:gap-16 md:py-28">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Запис</p>
          <h2 className="mt-4 text-2xl font-medium leading-tight sm:text-3xl">
            Вземи безплатна оценка и тест
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Имате ли опасения, че процедурата ще боли или че ще останат белези? Запишете се за
            безплатна консултация на място. Ще направя анализ на пигмента и{" "}
            <strong className="font-semibold text-foreground">един безплатен тестов импулс</strong>{" "}
            на кожата ви, за да видите лазера в действие без никакви ангажименти.
          </p>
          <dl className="mt-10 space-y-6">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
              <Phone className="mt-1 size-5 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-sm text-muted-foreground">Телефон</dt>
                <dd>
                  <a href={CONTACT.phoneHref} className="text-xl font-semibold hover:text-primary">
                    {CONTACT.phoneDisplay}
                  </a>
                </dd>
              </div>
            </div>
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
              <MapPin className="mt-1 size-5 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-sm text-muted-foreground">Адрес</dt>
                <dd>
                  <a
                    href={CONTACT.mapHref}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xl font-semibold hover:text-primary"
                  >
                    {CONTACT.address}
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="min-w-0 rounded-3xl border bg-card p-6 sm:p-8">
          {sent ? (
            <div role="status" className="flex h-full flex-col items-start justify-center py-10">
              <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-medium">Успешно изпратено!</h3>
              <p className="mt-3 text-muted-foreground">
                Ще се свържа с вас съвсем скоро за потвърждение.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="booking-name" className="text-sm font-semibold">
                  Вашето име
                </label>
                <input
                  id="booking-name"
                  name="name"
                  autoComplete="name"
                  maxLength={80}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "booking-name-error" : undefined}
                  className={fieldClass}
                />
                {errors.name ? (
                  <p id="booking-name-error" className="mt-2 text-sm text-destructive">
                    {errors.name}
                  </p>
                ) : null}
              </div>
              <div>
                <label htmlFor="booking-phone" className="text-sm font-semibold">
                  Телефон (Viber)
                </label>
                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  maxLength={25}
                  placeholder="+359"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-invalid={errors.phone ? true : undefined}
                  aria-describedby={errors.phone ? "booking-phone-error" : undefined}
                  className={fieldClass}
                />
                {errors.phone ? (
                  <p id="booking-phone-error" className="mt-2 text-sm text-destructive">
                    {errors.phone}
                  </p>
                ) : null}
              </div>
              <div>
                <label htmlFor="booking-service" className="text-sm font-semibold">
                  Услуга
                </label>
                <select
                  id="booking-service"
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className={fieldClass}
                >
                  {SERVICES.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
              {failed ? (
                <p role="alert" className="text-sm text-destructive">
                  Заявката не беше изпратена. Моля, обадете се на {CONTACT.phoneDisplay}.
                </p>
              ) : null}
              <button
                type="submit"
                disabled={mutation.isPending}
                className="h-14 w-full rounded-full bg-primary font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
              >
                {mutation.isPending ? "Изпращане..." : "Запази безплатен тест"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
