import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const waitlistSchema = z.object({
  name: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(200),
  device: z.enum(["iphone", "macbook", "ipad", "watch", "airpods", "all"]),
  interest: z.string().trim().max(300).optional().default(""),
});

const contactSchema = z.object({
  name: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(1).max(2000),
});

/**
 * Waitlist signup endpoint. Currently logs server-side; once Lovable Cloud is
 * enabled this can persist to a `waitlist` table with RLS.
 */
export const joinWaitlist = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => waitlistSchema.parse(input))
  .handler(async ({ data }) => {
    console.log("[waitlist]", data);
    return { ok: true as const, message: "You're on the list." };
  });

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    console.log("[contact]", data);
    return { ok: true as const, message: "Message received." };
  });
