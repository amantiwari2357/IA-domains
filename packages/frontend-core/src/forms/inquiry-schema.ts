import { z } from "zod";

export const inquiryFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(/^[0-9+\s-]+$/, "Please enter a valid phone number"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  budget: z.string().optional(),
  property_id: z.string().optional(),
  message: z.string().optional(),
});

export type InquiryFormValues = z.infer<typeof inquiryFormSchema>;
