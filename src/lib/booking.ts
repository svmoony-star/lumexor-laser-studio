import { z } from "zod";

// Client-safe booking schema, shared by the form and the server function.
export const SERVICES = [
  { id: "consultation", label: "Безплатна консултация + тест-импулс" },
  { id: "brows", label: "Премахване на вежди / микроблейдинг" },
  { id: "tattoo", label: "Премахване на татуировка" },
  { id: "skin", label: "Възстановяване на кожа / белези" },
  { id: "package", label: "Пакет „До чиста кожа“" },
] as const;

// The short choices shown in the form; the owner clarifies the details in the chat.
export const FORM_CHOICES = [
  { id: "tattoo", label: "Татуировка" },
  { id: "brows", label: "Вежди или друг грим" },
  { id: "skin", label: "Белези" },
  { id: "consultation", label: "Още не знам" },
] as const satisfies readonly { id: (typeof SERVICES)[number]["id"]; label: string }[];

const serviceIds = SERVICES.map((s) => s.id) as [string, ...string[]];

export const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Моля, въведете името си" })
    .max(80, { message: "Името е твърде дълго" }),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{6,24}$/, { message: "Моля, въведете валиден телефон" }),
  service: z.enum(serviceIds, { message: "Изберете услуга" }),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export function serviceLabel(id: string): string {
  return SERVICES.find((s) => s.id === id)?.label ?? id;
}

export function formatBookingMessage(input: BookingInput): string {
  const service = serviceLabel(input.service);
  return `🚀 Нова заявка!\n👤 Име: ${input.name}\n📞 Тел: ${input.phone}\n🛠 Услуга: ${service}`;
}
