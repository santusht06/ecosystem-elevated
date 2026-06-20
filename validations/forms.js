import { z } from "zod";

export const reviewSchema = z.object({
  rating: z
    .number()
    .min(1, "Please select a rating")
    .max(5, "Rating must be between 1 and 5"),
  title: z
    .string()
    .min(1, "Title is required")
    .max(100, "Title must be less than 100 characters"),
  body: z
    .string()
    .min(10, "Review must be at least 10 characters")
    .max(2000, "Review must be less than 2000 characters"),
});

export const addressSchema = z.object({
  label: z.string().optional(),
  name: z.string().min(1, "Name is required").max(100),
  line1: z.string().min(1, "Address line 1 is required").max(200),
  line2: z.string().max(200).optional().or(z.literal("")),
  city: z.string().min(1, "City is required").max(100),
  state: z.string().min(1, "State is required").max(100),
  zip: z.string().min(1, "Postal code is required").max(20),
  country: z.string().min(1, "Country is required").max(100),
  phone: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number")
    .optional()
    .or(z.literal("")),
  isDefault: z.boolean().optional(),
});

export const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  subject: z.string().min(1, "Subject is required").max(200),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must be less than 5000 characters"),
});

export const newsletterSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
});

export const couponSchema = z.object({
  code: z
    .string()
    .min(1, "Coupon code is required")
    .max(30, "Invalid coupon code")
    .transform((val) => val.toUpperCase().trim()),
});

export const checkoutSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  shippingAddress: addressSchema,
  shippingMethod: z.string().min(1, "Please select a shipping method"),
  paymentMethod: z.enum(["stripe", "razorpay", "cod"], {
    errorMap: () => ({ message: "Please select a payment method" }),
  }),
  notes: z.string().max(500).optional().or(z.literal("")),
});
