import { z, type ZodError } from "zod";

const optionalString = z.preprocess((value) => {
  if (value === undefined || value === null) return "";
  return String(value);
}, z.string());

const requiredString = (message: string) =>
  z.preprocess((value) => {
    if (value === undefined || value === null) return "";
    return String(value);
  }, z.string().trim().min(1, message));

function isUploaded(value: unknown): boolean {
  if (value == null || value === "") return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (typeof File !== "undefined" && value instanceof File) return value.size > 0;
  if (typeof Blob !== "undefined" && value instanceof Blob) return value.size > 0;
  return false;
}

const requiredUpload = (message: string) =>
  z.any().superRefine((value, ctx) => {
    if (!isUploaded(value)) {
      ctx.addIssue({ code: "custom", message });
    }
  });

function optionalNumberIssue(
  value: unknown,
  label: string,
  ctx: z.RefinementCtx,
  path: Array<string | number>,
) {
  const raw = String(value ?? "").trim();
  if (!raw) return;
  const n = Number(raw);
  if (Number.isNaN(n)) {
    ctx.addIssue({ code: "custom", message: `${label} must be a valid number`, path });
    return;
  }
  if (n < 0) {
    ctx.addIssue({ code: "custom", message: `${label} cannot be negative`, path });
  }
}

function requireRowFields(
  ctx: z.RefinementCtx,
  rows: Array<Record<string, unknown>> | undefined,
  basePath: Array<string | number>,
  fields: Array<{ key: string; message: string }>,
) {
  (rows ?? []).forEach((row, index) => {
    fields.forEach(({ key, message }) => {
      if (!String(row?.[key] ?? "").trim()) {
        ctx.addIssue({
          code: "custom",
          message,
          path: [...basePath, index, key],
        });
      }
    });
  });
}

const activeRow = z.object({
  id: z.string().optional(),
  order: z.number().optional().default(0),
  is_active: z.boolean().optional().default(true),
});

export const detailPageCreateDefaults = {
  property: {
    title: "",
    description: "",
    locality: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    listing_type: "Sale",
    property_type: "residential",
    floor_no: "",
    total_floors: "",
    plot_area: "",
    plot_area_unit: "",
    price_per_sqft: "",
    flagship: "",
  },
  overview: {
    overview_title: "",
    overview_description: "",
  },
  virtual_tour: {
    virtual_title: "",
    virtual_description: "",
  },
  amenities: [] as Array<{
    name: string;
    title: string;
    description: string;
    image?: File | string | null;
  }>,
  media: {
    main_image: null as File | string | null,
    property_images: [] as Array<File | string>,
    project_logo: null as File | string | null,
    spotlight_image: null as File | string | null,
    landmark_image: null as File | string | null,
  },
  growth_pillars: {
    title: "",
    subtitle: "",
    pillars: [] as Array<{
      id?: string;
      label: string;
      description: string;
      order: number;
      is_active: boolean;
      image?: File | string | null;
    }>,
  },
  faith_fuels_fortune: {
    title: "",
    highlights: [] as Array<{
      id?: string;
      title: string;
      description: string;
      order: number;
      is_active: boolean;
      image?: File | string | null;
    }>,
  },
  book_a_call: {
    title: "",
    subtitle: "",
    benefits: [] as Array<{
      id?: string;
      text: string;
      order: number;
      is_active: boolean;
    }>,
  },
  property_ownership: {
    title: "",
    cta_text: "",
    steps: [] as Array<{
      id?: string;
      step_number: string;
      title: string;
      description: string;
      duration: string;
      order: number;
      is_active: boolean;
    }>,
  },
  branded_land: {
    title: "",
    features: [] as Array<{
      id?: string;
      title: string;
      description: string;
      order: number;
      is_active: boolean;
      icon?: File | string | null;
      image?: File | string | null;
    }>,
  },
  faqs: {
    title: "",
    intro: "",
    items: [] as Array<{
      id?: string;
      question: string;
      answer: string;
    }>,
  },
};

const propertySchema = z
  .object({
    title: requiredString("Title is required"),
    description: requiredString("Description is required"),
    locality: optionalString,
    address: requiredString("Address is required"),
    city: requiredString("City is required"),
    state: requiredString("State is required"),
    pincode: z.preprocess((value) => {
      if (value === undefined || value === null) return "";
      return String(value).trim();
    }, z.string().regex(/^$|^\d{6}$/, "Pincode must be 6 digits")),
    listing_type: requiredString("Listing type is required"),
    property_type: requiredString("Property type is required"),
    floor_no: optionalString,
    total_floors: optionalString,
    plot_area: optionalString,
    plot_area_unit: optionalString,
    price_per_sqft: optionalString,
    flagship: optionalString,
  })
  .superRefine((data, ctx) => {
    optionalNumberIssue(data.floor_no, "Floor no", ctx, ["floor_no"]);
    optionalNumberIssue(data.total_floors, "Total floors", ctx, ["total_floors"]);
    optionalNumberIssue(data.plot_area, "Plot area", ctx, ["plot_area"]);
  });

const mediaStep1Schema = z.object({
  main_image: requiredUpload("Main image is required"),
  property_images: z.array(z.any()).optional().default([]),
  project_logo: z.any().optional().nullable(),
  spotlight_image: z.any().optional().nullable(),
  landmark_image: z.any().optional().nullable(),
});

const overviewSchema = z.object({
  overview_title: optionalString,
  overview_description: optionalString,
});

const virtualTourSchema = z.object({
  virtual_title: optionalString,
  virtual_description: optionalString,
});

const amenitiesItemSchema = z.object({
  name: optionalString,
  title: optionalString,
  description: optionalString,
  image: z.any().optional(),
});

const pillarSchema = activeRow.extend({
  label: optionalString,
  description: optionalString,
  image: z.any().optional(),
});

const highlightSchema = activeRow.extend({
  title: optionalString,
  description: optionalString,
  image: z.any().optional(),
});

const benefitSchema = activeRow.extend({
  text: optionalString,
});

const ownershipStepSchema = activeRow.extend({
  step_number: optionalString,
  title: optionalString,
  description: optionalString,
  duration: optionalString,
});

const brandedFeatureSchema = activeRow.extend({
  title: optionalString,
  description: optionalString,
  icon: z.any().optional(),
  image: z.any().optional(),
});

const faqItemSchema = z.object({
  id: z.string().optional(),
  question: optionalString,
  answer: optionalString,
});

const amenitiesSchema = z
  .array(amenitiesItemSchema)
  .optional()
  .default([])
  .superRefine((rows, ctx) => {
    requireRowFields(ctx, rows as Array<Record<string, unknown>>, [], [
      { key: "name", message: "Amenity name is required" },
    ]);
  });

const growthPillarsSchema = z
  .object({
    title: optionalString,
    subtitle: optionalString,
    pillars: z.array(pillarSchema).optional().default([]),
  })
  .superRefine((data, ctx) => {
    requireRowFields(
      ctx,
      data.pillars as Array<Record<string, unknown>>,
      ["pillars"],
      [{ key: "label", message: "Pillar label is required" }],
    );
  });

const faithSchema = z
  .object({
    title: optionalString,
    highlights: z.array(highlightSchema).optional().default([]),
  })
  .superRefine((data, ctx) => {
    requireRowFields(
      ctx,
      data.highlights as Array<Record<string, unknown>>,
      ["highlights"],
      [{ key: "title", message: "Highlight title is required" }],
    );
  });

const bookACallSchema = z
  .object({
    title: optionalString,
    subtitle: optionalString,
    benefits: z.array(benefitSchema).optional().default([]),
  })
  .superRefine((data, ctx) => {
    requireRowFields(
      ctx,
      data.benefits as Array<Record<string, unknown>>,
      ["benefits"],
      [{ key: "text", message: "Benefit text is required" }],
    );
  });

const ownershipSchema = z
  .object({
    title: optionalString,
    cta_text: optionalString,
    steps: z.array(ownershipStepSchema).optional().default([]),
  })
  .superRefine((data, ctx) => {
    requireRowFields(
      ctx,
      data.steps as Array<Record<string, unknown>>,
      ["steps"],
      [{ key: "title", message: "Step title is required" }],
    );
  });

const brandedLandSchema = z
  .object({
    title: optionalString,
    features: z.array(brandedFeatureSchema).optional().default([]),
  })
  .superRefine((data, ctx) => {
    requireRowFields(
      ctx,
      data.features as Array<Record<string, unknown>>,
      ["features"],
      [{ key: "title", message: "Feature title is required" }],
    );
  });

const faqsSchema = z
  .object({
    title: optionalString,
    intro: optionalString,
    items: z.array(faqItemSchema).optional().default([]),
  })
  .superRefine((data, ctx) => {
    (data.items ?? []).forEach((item, index) => {
      const q = String(item.question ?? "").trim();
      const a = String(item.answer ?? "").trim();
      if (q && a) return;
      if (!q) {
        ctx.addIssue({
          code: "custom",
          message: "Question is required",
          path: ["items", index, "question"],
        });
      }
      if (!a) {
        ctx.addIssue({
          code: "custom",
          message: "Answer is required",
          path: ["items", index, "answer"],
        });
      }
    });
  });

export const detailPageCreateSchemas = {
  1: z.object({
    property: propertySchema,
    media: mediaStep1Schema,
  }),
  2: z.object({
    overview: overviewSchema,
    virtual_tour: virtualTourSchema,
    amenities: amenitiesSchema,
  }),
  3: z.object({
    growth_pillars: growthPillarsSchema,
    faith_fuels_fortune: faithSchema,
  }),
  4: z.object({
    book_a_call: bookACallSchema,
    property_ownership: ownershipSchema,
    branded_land: brandedLandSchema,
  }),
  5: z.object({
    faqs: faqsSchema,
  }),
} as const;

export const detailPageCreateFullSchema = z.object({
  property: propertySchema,
  media: mediaStep1Schema,
  overview: overviewSchema,
  virtual_tour: virtualTourSchema,
  amenities: amenitiesSchema,
  growth_pillars: growthPillarsSchema,
  faith_fuels_fortune: faithSchema,
  book_a_call: bookACallSchema,
  property_ownership: ownershipSchema,
  branded_land: brandedLandSchema,
  faqs: faqsSchema,
});

export function detailPageZodErrors(error: ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.map(String).join(".");
    if (!key || out[key]) continue;
    out[key] = issue.message || "Invalid value";
  }
  return out;
}

export function firstDetailPageErrorStep(errors: Record<string, string>): number {
  for (const key of Object.keys(errors)) {
    if (
      key.startsWith("property.") ||
      key.startsWith("media.main_image") ||
      key.startsWith("media.project_logo") ||
      key.startsWith("media.property_images")
    ) {
      return 1;
    }
    if (
      key.startsWith("overview.") ||
      key.startsWith("virtual_tour.") ||
      key.startsWith("amenities") ||
      key.startsWith("media.spotlight") ||
      key.startsWith("media.landmark")
    ) {
      return 2;
    }
    if (key.startsWith("growth_pillars") || key.startsWith("faith_fuels_fortune")) {
      return 3;
    }
    if (
      key.startsWith("book_a_call") ||
      key.startsWith("property_ownership") ||
      key.startsWith("branded_land")
    ) {
      return 4;
    }
    if (key.startsWith("faqs")) return 5;
  }
  return 1;
}

export type DetailPageCreateForm = typeof detailPageCreateDefaults;

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function str(value: unknown, fallback = ""): string {
  if (value === undefined || value === null) return fallback;
  return String(value);
}

function pickFile(value: unknown): File | string | null {
  if (typeof File !== "undefined" && value instanceof File) return value;
  if (typeof value === "string" && value.trim()) return value.trim();
  return null;
}

function pickFiles(value: unknown): Array<File | string> {
  if (!Array.isArray(value)) {
    const one = pickFile(value);
    return one ? [one] : [];
  }
  return value
    .map((item) => pickFile(item))
    .filter((item): item is File | string => Boolean(item));
}

function amenitiesFromValue(value: unknown): DetailPageCreateForm["amenities"] {
  const rows = Array.isArray(value)
    ? value
    : value && typeof value === "object"
      ? [value]
      : [];
  return rows.map((item) => {
    const row = asRecord(item);
    return {
      name: str(row.name),
      title: str(row.title),
      description: str(row.description),
      image: pickFile(row.image),
    };
  });
}

function rowMeta(
  row: Record<string, unknown>,
  index: number,
  keepRowIds: boolean,
) {
  const id = String(row.id ?? "").trim();
  return {
    ...(keepRowIds && id ? { id } : {}),
    order: Number.isFinite(Number(row.order)) ? Number(row.order) : index,
    is_active: row.is_active !== false,
  };
}

export function sanitizeDetailPageForm(
  data: Record<string, unknown> | DetailPageCreateForm,
  options?: { keepRowIds?: boolean },
): DetailPageCreateForm {
  const keepRowIds = Boolean(options?.keepRowIds);
  const root = asRecord(data);
  const property = asRecord(root.property);
  const overview = asRecord(root.overview);
  const virtualTour = asRecord(root.virtual_tour);
  const media = asRecord(root.media);
  const growth = asRecord(root.growth_pillars);
  const faith = asRecord(root.faith_fuels_fortune);
  const book = asRecord(root.book_a_call);
  const ownership = asRecord(root.property_ownership);
  const branded = asRecord(root.branded_land);
  const faqs = asRecord(root.faqs);

  return {
    property: {
      title: str(property.title),
      description: str(property.description),
      locality: str(property.locality),
      address: str(property.address),
      city: str(property.city),
      state: str(property.state),
      pincode: str(property.pincode),
      listing_type: str(
        property.listing_type,
        detailPageCreateDefaults.property.listing_type,
      ),
      property_type: str(
        property.property_type,
        detailPageCreateDefaults.property.property_type,
      ),
      floor_no: str(property.floor_no),
      total_floors: str(property.total_floors),
      plot_area: str(property.plot_area),
      plot_area_unit: str(property.plot_area_unit),
      price_per_sqft: str(property.price_per_sqft),
      flagship: str(property.flagship),
    },
    overview: {
      overview_title: str(overview.overview_title),
      overview_description: str(overview.overview_description),
    },
    virtual_tour: {
      virtual_title: str(virtualTour.virtual_title),
      virtual_description: str(virtualTour.virtual_description),
    },
    amenities: amenitiesFromValue(root.amenities),
    media: {
      main_image: pickFile(media.main_image),
      property_images: pickFiles(media.property_images),
      project_logo: pickFile(media.project_logo),
      spotlight_image: pickFile(media.spotlight_image),
      landmark_image: pickFile(media.landmark_image),
    },
    growth_pillars: {
      title: str(growth.title),
      subtitle: str(growth.subtitle),
      pillars: (Array.isArray(growth.pillars) ? growth.pillars : []).map(
        (item, index) => {
          const row = asRecord(item);
          return {
            ...rowMeta(row, index, keepRowIds),
            label: str(row.label),
            description: str(row.description),
            image: pickFile(row.image),
          };
        },
      ),
    },
    faith_fuels_fortune: {
      title: str(faith.title),
      highlights: (Array.isArray(faith.highlights) ? faith.highlights : []).map(
        (item, index) => {
          const row = asRecord(item);
          return {
            ...rowMeta(row, index, keepRowIds),
            title: str(row.title),
            description: str(row.description),
            image: pickFile(row.image),
          };
        },
      ),
    },
    book_a_call: {
      title: str(book.title),
      subtitle: str(book.subtitle),
      benefits: (Array.isArray(book.benefits) ? book.benefits : []).map(
        (item, index) => {
          const row = asRecord(item);
          return {
            ...rowMeta(row, index, keepRowIds),
            text: str(row.text),
          };
        },
      ),
    },
    property_ownership: {
      title: str(ownership.title),
      cta_text: str(ownership.cta_text),
      steps: (Array.isArray(ownership.steps) ? ownership.steps : []).map(
        (item, index) => {
          const row = asRecord(item);
          return {
            ...rowMeta(row, index, keepRowIds),
            step_number: str(row.step_number),
            title: str(row.title),
            description: str(row.description),
            duration: str(row.duration),
          };
        },
      ),
    },
    branded_land: {
      title: str(branded.title),
      features: (Array.isArray(branded.features) ? branded.features : []).map(
        (item, index) => {
          const row = asRecord(item);
          return {
            ...rowMeta(row, index, keepRowIds),
            title: str(row.title),
            description: str(row.description),
            icon: pickFile(row.icon),
            image: pickFile(row.image),
          };
        },
      ),
    },
    faqs: {
      title: str(faqs.title),
      intro: str(faqs.intro),
      items: (Array.isArray(faqs.items) ? faqs.items : []).map((item) => {
        const row = asRecord(item);
        const id = String(row.id ?? "").trim();
        return {
          ...(keepRowIds && id ? { id } : {}),
          question: str(row.question),
          answer: str(row.answer),
        };
      }),
    },
  };
}
