// lib/schemas/partner.ts
import { z } from "zod";

export const partnerSchema = z.object({
  businessName: z.string().min(2, "Business name is required").max(100),
  partnerType: z.enum(["INDIVIDUAL", "BUSINESS"]),
  email: z.string().email("Invalid email"),
  phone: z.string().min(8, "Phone must be at least 8 digits").max(20),
  city: z.string().optional(),
  address: z.string().optional(),
  status: z.enum(["PENDING", "APPROVED", "REJECTED", "SUSPENDED", "EXPIRED"]).default("PENDING"),
  subscriptionPlan: z.string().optional(),
  subscriptionStart: z.string().optional(), // or z.date() if you parse it
  subscriptionEnd: z.string().optional(),
 bookingLimit: z
    .string()
    .transform((val) => (val === "" ? null : Number(val)))
    .refine((val) => val === null || (!isNaN(val) && Number.isInteger(val) && val > 0), {
      message: "Must be a positive integer",
    })
    .optional(),

  commissionPercent: z
    .string()
    .transform((val) => (val === "" ? null : Number(val)))
    .refine((val) => val === null || (!isNaN(val) && val >= 0 && val <= 100), {
      message: "Must be between 0 and 100",
    })
    .optional(),
});

export type PartnerFormData = z.infer<typeof partnerSchema>;