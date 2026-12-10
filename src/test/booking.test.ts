import { bookingSchema, formatBookingMessage } from "@/lib/booking";

describe("booking request", () => {
  it("rejects a request without a usable phone number", () => {
    expect(bookingSchema.safeParse({ name: "Иван", phone: "abc", service: "tattoo" }).success).toBe(
      false,
    );
  });

  it("puts name, phone and chosen service in the Telegram message", () => {
    const input = bookingSchema.parse({
      name: " Иван ",
      phone: "+359 88 123 4567",
      service: "tattoo",
    });
    expect(formatBookingMessage(input)).toBe(
      "🚀 Нова заявка!\n👤 Име: Иван\n📞 Тел: +359 88 123 4567\n🛠 Услуга: Премахване на татуировка",
    );
  });
});
