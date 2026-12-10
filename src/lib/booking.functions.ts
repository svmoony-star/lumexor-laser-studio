import { createServerFn } from "@tanstack/react-start";
import { bookingSchema, formatBookingMessage } from "./booking";
import { sendOwnerTelegramMessage } from "./telegram.server";

export const submitBooking = createServerFn({ method: "POST" })
  .inputValidator((d) => bookingSchema.parse(d))
  .handler(async ({ data }) => {
    const result = await sendOwnerTelegramMessage(formatBookingMessage(data));
    return { ok: result.ok };
  });
