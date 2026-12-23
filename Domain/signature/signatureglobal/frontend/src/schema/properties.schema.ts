import { z } from "zod";
import { isValidEmail, isValidUrl, mandatory, optionalUrl } from "./schema";
import { amenitiesIcons } from "@/app/data";

const optionalChoice = (
  options: readonly string[],
  message = "Invalid selection",
) =>
  z
    .union([z.string(), z.undefined(), z.literal("")])
    .transform((v) => {
      if (typeof v !== "string") return undefined;
      const trimmed = v.trim();
      return trimmed !== "" ? trimmed : undefined;
    })
    .refine((v) => v === undefined || options.includes(v), message);

const requiredNonNegativeNumber = (
  requiredMessage: string,
  invalidMessage: string,
) =>
  z
    .union([z.string(), z.number()])
    .transform((v) => {
      if (typeof v === "number") return v;
      const trimmed = v.trim();
      if (trimmed === "") return Number.NaN;
      return Number(trimmed);
    })
    .refine((v) => !Number.isNaN(v), requiredMessage)
    .refine((v) => v >= 0, invalidMessage);

function parseOptionalNumber(value: unknown): number | null | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value === "number") return value;
  const trimmed = String(value).trim();
  if (trimmed === "") return undefined;
  const n = Number(trimmed);
  if (Number.isNaN(n)) return null;
  return n;
}

function validateOptionalNonNegativeField(
  value: unknown,
  ctx: z.RefinementCtx,
  path: (string | number)[],
  label: string,
) {
  const parsed = parseOptionalNumber(value);
  if (parsed === undefined) return;
  if (parsed === null) {
    ctx.addIssue({
      code: "custom",
      message: `${label} must be a valid number`,
      path,
    });
    return;
  }
  if (parsed < 0) {
    ctx.addIssue({
      code: "custom",
      message: `${label} cannot be negative`,
      path,
    });
  }
}

export const PROPERTY_TYPES: {
  label: string;
  value: string;
  categories: string[];
}[] = [
  {
    label: "Residential",
    value: "residential",
    categories: [ "Flat", "Luxury Villa", "Independent Floor", "Farm House", "Senior Living", "Affordable Homes", "Bungalow", "Penthouse", "Studio Apartment"],
  },
  {
    label: "Commercial",
    value: "commercial",
    categories: [
      "Shop cum office",
      "Hotel / Resort",
      "Retail",
      "Office Space",
    ],
  },
  {
    label: "Land",
    value: "land",
    categories: ["Residential Plots","Agricultural land", "Commercial land"],
  },
  {
    label: "Industrial",
    value: "industrial",
    categories: ["Factory", "Warehouse", "Cold storage",],
  },
] as const;


export const fields = {
  listing_type: {
    label: "Listing type",
    name: "Listing type",
    options: ["Sale"],
  },
  property_type: {
    label: "Property type",
    name: "Property type",
    options: PROPERTY_TYPES,
  },
  property_subtype: {
    label: "Property subtype",
    name: "Property subtype",
    
    options: [...new Set(PROPERTY_TYPES.flatMap((type) => type.categories))],
  },
  configuration: {
    label: "Configuration",
    name: "Configuration",
    options: ["1 BHK", "2 BHK", "3 BHK", "4 BHK", "4+ BHK", "Penthouse"],
  },
  bedrooms: {
    label: "Bedrooms",
    name: "Bedrooms",
    options: ["1", "2", "3", "4", "5", "5+"],
  },
  bathrooms: {
    label: "Bathrooms",
    name: "Bathrooms",
    options: ["1", "2", "3", "4", "5", "5+"],
  },
  balconies: {
    label: "Balconies",
    name: "Balconies",
    options: ["1", "2", "3", "3+"],
  },
  is_parking: {
    label: "Is parking",
    name: "Is parking",
    options: ["Yes", "No"],
  },
  furnished_type: {
    label: "Furnished type",
    name: "Furnished type",
    options: ["Semi-Furnished", "Fully-Furnished", "Unfurnished", "Other"],
  },
  posession: {
    label: "Project Status",
    name: "Posession",
    options: ["Upcoming Projects", "New Launch Projects", "Under Construction", "Ready To Move"],
  },
  age_of_property: {
    label: "Age of property",
    name: "Age of property",
    options: ["New","0-1 year", "1-2 years", "2-5 years", "5 + years"],
  },
  amenities: {
    label: "Amenities",
    name: "Amenities",
    options: amenitiesIcons.map((amenity) => amenity.name)
  },
  plot_unit: {
    label: "Plot unit",
    name: "Plot unit",
    options: ["Sq. Ft.", "Sq. Yards", "Sq. Meters", "Sq. Acres"],
  },
  is_rera_approved: {
    label: "Is RERA approved",
    name: "Is RERA approved",
    options: ["Yes", "No"] as const,
  },
} as const;

export type PropertyFaqItem = {
  question: string;
  answer: string;
};

export type PropertyUpdateItem = {
  month: string;
  year: string;
  description: string;
};

export type PropertyConfigurationItem = {
  configuration: string;
  carpet_area_options: {
    carpet_area: string;
    super_area: string;
    asking_price: string;
  }[];
  image_2d?: unknown;
  image_3d?: unknown;
};

function stringFromUnknown(value: unknown): string {
  return typeof value === "string" ? value : String(value ?? "");
}

export function normalizePropertyConfigurationsForForm(value: unknown): PropertyConfigurationItem[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item): PropertyConfigurationItem | null => {
      if (!item || typeof item !== "object") return null;
      const row = item as Record<string, unknown>;
      const options = Array.isArray(row.carpet_area_options)
        ? row.carpet_area_options
            .map((option) => {
              if (!option || typeof option !== "object") return null;
              const optionRow = option as Record<string, unknown>;
              return {
                carpet_area: stringFromUnknown(optionRow.carpet_area),
                super_area: stringFromUnknown(optionRow.super_area),
                asking_price: stringFromUnknown(optionRow.asking_price),
              };
            })
            .filter((option): option is PropertyConfigurationItem["carpet_area_options"][number] =>
              Boolean(option),
            )
        : [];
      const normalized: PropertyConfigurationItem = {
        configuration: stringFromUnknown(row.configuration),
        carpet_area_options: options.length
          ? options
          : [{ carpet_area: "", super_area: "", asking_price: "" }],
      };
      if (row.image_2d !== undefined) normalized.image_2d = row.image_2d;
      if (row.image_3d !== undefined) normalized.image_3d = row.image_3d;
      return normalized;
    })
    .filter((item): item is PropertyConfigurationItem => Boolean(item));
}

export function propertyConfigurationsForPayload(value: unknown): PropertyConfigurationItem[] {
  return normalizePropertyConfigurationsForForm(value)
    .map((item) => ({
      configuration: item.configuration.trim(),
      carpet_area_options: item.carpet_area_options
        .map((option) => ({
          carpet_area: option.carpet_area.trim(),
          super_area: option.super_area.trim(),
          asking_price: option.asking_price.trim(),
        }))
        .filter(
          (option) =>
            option.carpet_area || option.super_area || option.asking_price,
        ),
    }))
    .filter((item) => item.configuration && item.carpet_area_options.length > 0);
}

export function normalizePropertyTagsForForm(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .map((item) => stringFromUnknown(item))
      .filter((item) => item.trim());
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith("[")) {
      try {
        const parsed = JSON.parse(trimmed) as unknown;
        if (Array.isArray(parsed)) return normalizePropertyTagsForForm(parsed);
      } catch {
        
      }
    }
    return trimmed.split(",").map((item) => item.trim()).filter(Boolean);
  }
  return [];
}

export function propertyTagsForPayload(value: unknown): string[] {
  return normalizePropertyTagsForForm(value)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function normalizePropertyFaqsForForm(value: unknown): PropertyFaqItem[] {
  if (!Array.isArray(value)) return [];
  const out: PropertyFaqItem[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const question = typeof row.question === "string" ? row.question : String(row.question ?? "");
    const answer = typeof row.answer === "string" ? row.answer : String(row.answer ?? "");
    if (question.trim() || answer.trim()) {
      out.push({ question, answer });
    }
  }
  return out;
}

export function propertyFaqsForPayload(value: unknown): PropertyFaqItem[] {
  return normalizePropertyFaqsForForm(value)
    .map((item) => ({
      question: item.question.trim(),
      answer: item.answer.trim(),
    }))
    .filter((item) => item.question && item.answer);
}

export function normalizePropertyUpdatesForForm(value: unknown): PropertyUpdateItem[] {
  if (!Array.isArray(value)) return [];
  const out: PropertyUpdateItem[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const month = typeof row.month === "string" ? row.month : String(row.month ?? "");
    const year = typeof row.year === "string" ? row.year : String(row.year ?? "");
    const description = typeof row.description === "string" ? row.description : String(row.description ?? "");
    if (month.trim() || year.trim() || description.trim()) {
      out.push({ month, year, description });
    }
  }
  return out;
}

export function propertyUpdatesForPayload(value: unknown): PropertyUpdateItem[] {
  return normalizePropertyUpdatesForForm(value)
    .map((item) => ({
      month: item.month.trim(),
      year: item.year.trim(),
      description: item.description.trim(),
    }))
    .filter((item) => item.month && item.year && item.description);
}

const propertyUpdateRowSchema = z.object({
  month: z.string(),
  year: z.string(),
  description: z.string(),
});

const propertyFaqRowSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

const propertyConfigurationRowSchema = z.object({
  configuration: z.string(),
  carpet_area_options: z.array(
    z.object({
      carpet_area: z.string(),
      super_area: z.string(),
      asking_price: z.string(),
    }),
  ),
  image_2d: z.any().optional(),
  image_3d: z.any().optional(),
});

function positiveNumberIssueMessage(label: string): string {
  return `${label} must be a positive number`;
}

function isPositiveNumberString(value: string): boolean {
  const n = Number(value);
  return Number.isFinite(n) && n > 0;
}

export const propertySchemas = {
  1: z
    .object({
      title: z.string(),
      project_name: z.string(),
      description: z.string(),
      carpet_area: z.string().trim().optional(),
      price_per_sqft: z.string().trim().optional(),
      asking_price: z.string().trim().optional(),
      listing_type: z.string().trim(),
      property_type: z.string().trim(),
      property_subtype: z.string().trim(),
      configuration: z.string().trim(),
      configurations: z.array(propertyConfigurationRowSchema).optional(),
      bedrooms: z.string().trim().optional(),
      bathrooms: z.string().trim().optional(),
      balconies: z.string().trim().optional(),
      is_parking: z.string().optional(),
      furnished_type: z.string().trim().optional(),
      posession: z.string().trim().optional(),
      age_of_property: z.string().trim().optional(),
      amenities: z.array(z.string()).optional(),
      floor_no: z.string().trim().optional(),
      total_floors: z.string().trim().optional(),
      built_up_area: z.string().trim().optional(),
      plot_area: z.string().trim().optional(),
      plot_area_unit: z.string().optional(),
      maintenance_charge: z.union([z.string(), z.number()]).optional(),
      property_ownership: z.string().optional(),
      developer: z.string().optional(),
      is_rera_approved: z.boolean().optional(),
      rera_registration_no: z.string().optional(),
      
      is_featured: z.boolean().optional(),
      
      featured_property: z.union([z.boolean(), z.string()]).optional(),
      
      is_exclusive: z.boolean().optional(),
      
      exclusive_property: z.union([z.boolean(), z.string()]).optional(),
      
      is_approved: z.boolean().optional(),
    })
    .superRefine((data, ctx) => {
      const optionalNumericFields = [
        ["carpet_area", "Carpet area"],
        ["price_per_sqft", "Price per sq. ft."],
        ["asking_price", "Asking price"],
        ["floor_no", "Floor no."],
        ["total_floors", "Total floors"],
        ["built_up_area", "Super area"],
        ["plot_area", "Plot area"],
        ["maintenance_charge", "Maintenance charge"],
      ] as const;

      for (const [field, label] of optionalNumericFields) {
        validateOptionalNonNegativeField(
          data[field as keyof typeof data],
          ctx,
          [field],
          label,
        );
      }

      const configurations = data.configurations ?? [];
      for (let i = 0; i < configurations.length; i++) {
        const firstOption = configurations[i]?.carpet_area_options?.[0];
        if (!firstOption) continue;
        const fieldsToValidate = [
          ["carpet_area", "Carpet area"],
          ["super_area", "Super Area"],
          ["asking_price", "Asking price"],
        ] as const;
        for (const [field, label] of fieldsToValidate) {
          const value = String(firstOption[field] ?? "").trim();
          if (!value) continue;
          const n = Number(value);
          if (Number.isNaN(n)) {
            ctx.addIssue({
              code: "custom",
              message: `${label} must be a valid number`,
              path: ["configurations", i, "carpet_area_options", 0, field],
            });
            continue;
          }
          if (n < 0) {
            ctx.addIssue({
              code: "custom",
              message: `${label} cannot be negative`,
              path: ["configurations", i, "carpet_area_options", 0, field],
            });
            continue;
          }
          if (!isPositiveNumberString(value)) {
            ctx.addIssue({
              code: "custom",
              message: positiveNumberIssueMessage(label),
              path: ["configurations", i, "carpet_area_options", 0, field],
            });
          }
        }
      }
    }),
  2: z.object({
    address: mandatory("Address is required"),
    landmark: mandatory("Landmark is required"),
    city: mandatory("City is required"),
    state: mandatory("State is required"),
    locality: z.string().optional(),
    pincode: z.string().optional(),
    country: mandatory("Country is required"),
    google_map_url: optionalUrl,
  }),
  3: z.object({
    main_image: z.union([z.string(), z.array(z.any())]).optional(),
    property_images: z.array(z.any()).optional(),
    brochure: z.any().optional(),
    floor_plan_images: z.union([z.string(), z.array(z.any())]).optional(),
    master_plan_images: z.union([z.string(), z.array(z.any())]).optional(),
    property_images_data: z
      .array(
        z.object({
          
          id: z.string().optional(),
          image: z.string(),
          caption: z.string().optional(),
        }),
      )
      .optional(),
  }),
  4: z
    .object({
      faqs: z.array(propertyFaqRowSchema).optional(),
      recent_updates: z.array(propertyUpdateRowSchema).optional(),
    })
    .superRefine((data, ctx) => {
      const list = data.faqs ?? [];
      for (let i = 0; i < list.length; i++) {
        const q = list[i]?.question?.trim() ?? "";
        const a = list[i]?.answer?.trim() ?? "";
        if ((q && a) || (!q && !a)) continue;
        if (!q) {
          ctx.addIssue({
            code: "custom",
            message: "Question is required",
            path: ["faqs", i, "question"],
          });
        }
        if (!a) {
          ctx.addIssue({
            code: "custom",
            message: "Answer is required",
            path: ["faqs", i, "answer"],
          });
        }
      }
    }),
  5: z.object({
    meta_title: z
      .preprocess(
        (v) => {
          if (v === undefined || v === null) return undefined;
          const s = String(v).trim();
          return s === "" ? undefined : s;
        },
        z
          .string()
          .max(70, "Keep under 70 characters for search snippets")
          .optional(),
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
    tags: z.array(z.string()).optional(),
  }),
} as const satisfies Record<1 | 2 | 3 | 4 | 5, z.ZodTypeAny>;

export const PropertyFullSchema = propertySchemas[1]
  .merge(propertySchemas[2])
  .merge(propertySchemas[3])
  .merge(propertySchemas[4])
  .merge(propertySchemas[5])
  .extend({
    configurations: z
      .preprocess(
        (v) => propertyConfigurationsForPayload(v),
        z.array(propertyConfigurationRowSchema),
      )
      .optional(),
    tags: z
      .preprocess((v) => propertyTagsForPayload(v), z.array(z.string()))
      .optional(),
    faqs: z
      .preprocess((v) => propertyFaqsForPayload(v), z.array(
        z.object({
          question: z.string().min(1),
          answer: z.string().min(1),
        }),
      ))
      .optional(),
    recent_updates: z
      .preprocess((v) => propertyUpdatesForPayload(v), z.array(
        z.object({
          month: z.string().min(1),
          year: z.string().min(1),
          description: z.string().min(1),
        }),
      ))
      .optional(),
  });


