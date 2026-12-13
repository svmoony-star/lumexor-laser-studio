import { createServerFn } from "@tanstack/react-start";
import { bookingSchema, formatBookingMessage, serviceLabel } from "./booking";
import { sendLeadToJarvis } from "./jarvis.server";
import { sendOwnerTelegramMessage } from "./telegram.server";

export const submitBooking = createServerFn({ method: "POST" })
  .inputValidator((d) => bookingSchema.parse(d))
  .handler(async ({ data }) => {
    const text = formatBookingMessage(data);
    // Main path: Jarvis adds the client to the CRM and writes to them in WhatsApp.
    const jarvis = await sendLeadToJarvis({
      name: data.name,
      phone: data.phone,
      service: serviceLabel(data.service),
      text,
    });
    if (jarvis.ok) return { ok: true };
    // Backup so a request is never lost while Jarvis is unreachable.
    const telegram = await sendOwnerTelegramMessage(text);
    return { ok: telegram.ok };
  });
