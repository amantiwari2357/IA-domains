import { z } from "zod";
import { mandatory, optionalPhone10Digits, optionalUrl, requiredPhone10Digits } from "./schema";

export const developerSchemas = {
  1: z.object({
    brand_name: mandatory("Brand name is required"),
    full_name: mandatory("Company name is required"),
    description: z.string().trim().optional(),
    website_url: optionalUrl,
    email: mandatory("Email is required").pipe(
      z.string().email("Enter a valid email"),
    ),
    phone: requiredPhone10Digits(),
    alternate_phone: optionalPhone10Digits(),
    logo: z.any().optional(),
    cover_image: z.any().optional(),
  }),
  2: z.object({
    office_address: z.string().trim().optional(),
    address: z.string().trim().optional(),
    pincode: z.string().trim().optional(),
    landmark: z.string().trim().optional(),
    city: z.string().trim().optional(),
    state: z.string().trim().optional(),
    country: z.string().trim().optional(),
    google_map_url: optionalUrl,
  }),
  3: z.object({
    rera_registration_no: z.string().trim().optional(),
    rera_link: optionalUrl,
    facebook_url: optionalUrl,
    linkedin_url: optionalUrl,
    twitter_url: optionalUrl,
    instagram_url: optionalUrl,
    is_verified: z.boolean().optional(),
    
    best_developer: z.boolean().optional(),
    
    
    
    
    
    
    
    
    
    
    
    
    
    total_project: z
      .union([z.number(), z.string()])
      .optional()
      .transform((v) => {
        if (typeof v === "number") return v;
        if (typeof v === "string" && v.trim() !== "") return Number(v);
        return undefined;
      })
      .refine(
        (v) => v === undefined || (!Number.isNaN(v) && v >= 0),
        "Invalid count",
      ),
    ongoing_project: z
      .union([z.number(), z.string()])
      .optional()
      .transform((v) => {
        if (typeof v === "number") return v;
        if (typeof v === "string" && v.trim() !== "") return Number(v);
        return undefined;
      })
      .refine(
        (v) => v === undefined || (!Number.isNaN(v) && v >= 0),
        "Invalid count",
      ),
    completed_project: z
      .union([z.number(), z.string()])
      .optional()
      .transform((v) => {
        if (typeof v === "number") return v;
        if (typeof v === "string" && v.trim() !== "") return Number(v);
        return undefined;
      })
      .refine(
        (v) => v === undefined || (!Number.isNaN(v) && v >= 0),
        "Invalid count",
      ),
  }),
  
  4: z.object({
    slug: z
      .preprocess((v) => {
        if (v === undefined || v === null) return undefined;
        const raw = String(v).trim();
        if (raw === "") return undefined;
        const s = raw
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, "")
          .replace(/-+/g, "-")
          .replace(/^-|-$/g, "");
        return s === "" ? undefined : s;
      }, z
        .string()
        .max(120, "Keep under 120 characters")
        .regex(
          /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
          "Use lowercase letters, numbers, and hyphens only",
        )
        .optional()),
    meta_title: z
      .preprocess(
        (v) => {
          if (v === undefined || v === null) return undefined;
          const s = String(v).trim();
          return s === "" ? undefined : s;
        },
        z.string().max(70, "Keep under 70 characters for search snippets").optional(),
      ),
    meta_description: z
      .preprocess(
        (v) => {
          if (v === undefined || v === null) return undefined;
          const s = String(v).trim();
          return s === "" ? undefined : s;
        },
        z
          .string()
          .max(320, "Keep under ~320 characters for meta description")
          .optional(),
      ),
    meta_keywords: z
      .preprocess(
        (v) => {
          if (v === undefined || v === null) return undefined;
          const s = String(v).trim();
          return s === "" ? undefined : s;
        },
        z.string().max(500).optional(),
      ),
    og_title: z
      .preprocess(
        (v) => {
          if (v === undefined || v === null) return undefined;
          const s = String(v).trim();
          return s === "" ? undefined : s;
        },
        z.string().max(70).optional(),
      ),
    og_description: z
      .preprocess(
        (v) => {
          if (v === undefined || v === null) return undefined;
          const s = String(v).trim();
          return s === "" ? undefined : s;
        },
        z.string().max(200).optional(),
      ),
    og_image: optionalUrl,
  }),
} as const;

export const IDeveloperFullInfo = developerSchemas[1]
  .merge(developerSchemas[2])
  .merge(developerSchemas[3])
  .merge(developerSchemas[4]);
