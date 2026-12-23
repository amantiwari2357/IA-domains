import type { DetailPageCreateForm } from "@/schema/detail-page-create.schema";
import { detailPageCreateDefaults } from "@/schema/detail-page-create.schema";

function text(value: unknown): string {
  if (value === undefined || value === null) return "";
  return String(value).trim();
}

function hasText(...values: unknown[]): boolean {
  return values.some((value) => text(value) !== "");
}

function withOrder<T extends { order?: number; is_active?: boolean; id?: string }>(
  rows: T[] | undefined,
  isEmpty: (row: T) => boolean,
) {
  return (rows ?? [])
    .filter((row) => !isEmpty(row))
    .map((row, index) => ({
      ...row,
      order: Number.isFinite(row.order) ? Number(row.order) : index,
      is_active: row.is_active !== false,
    }));
}

function withRowId<T extends Record<string, unknown> & { id?: string }>(row: T) {
  const id = text(row.id);
  if (!id) {
    const { id: _id, ...rest } = row;
    return rest;
  }
  return { ...row, id };
}

function normalizeForm(
  form: DetailPageCreateForm | Record<string, unknown>,
): DetailPageCreateForm {
  return {
    ...detailPageCreateDefaults,
    ...form,
    property: {
      ...detailPageCreateDefaults.property,
      ...((form as DetailPageCreateForm).property ?? {}),
    },
  } as DetailPageCreateForm;
}

function amenityRows(form: DetailPageCreateForm) {
  return (form.amenities ?? []).filter(
    (row) => hasText(row.name, row.title, row.description) || row.image instanceof File,
  );
}

function amenityCards(form: DetailPageCreateForm) {
  return amenityRows(form).map((row, index) => ({
    name: text(row.name) || text(row.title) || `Amenity ${index + 1}`,
    title: text(row.title) || text(row.name) || `Amenity ${index + 1}`,
    description: text(row.description),
  }));
}

function amenityNames(form: DetailPageCreateForm): string[] {
  return amenityCards(form)
    .map((row) => row.name)
    .filter(Boolean);
}

export function toDetailPageCreatePayload(
  form: DetailPageCreateForm | Record<string, unknown>,
) {
  const data = normalizeForm(form);
  const cards = amenityCards(data);

  return {
    property: {
      title: text(data.property.title),
      description: text(data.property.description),
      locality: text(data.property.locality),
      address: text(data.property.address),
      city: text(data.property.city),
      state: text(data.property.state),
      pincode: text(data.property.pincode),
      listing_type: text(data.property.listing_type),
      property_type: text(data.property.property_type),
      floor_no: text(data.property.floor_no),
      total_floors: text(data.property.total_floors),
      plot_area: text(data.property.plot_area),
      plot_area_unit: text(data.property.plot_area_unit),
      price_per_sqft: text(data.property.price_per_sqft),
      flagship: text(data.property.flagship),
      amenities: amenityNames(data),
    },
    amenities: cards,
    overview: {
      overview_title: text(data.overview.overview_title),
      overview_description: text(data.overview.overview_description),
    },
    virtual_tour: {
      virtual_title: text(data.virtual_tour.virtual_title),
      virtual_description: text(data.virtual_tour.virtual_description),
    },
    growth_pillars: {
      title: text(data.growth_pillars.title),
      subtitle: text(data.growth_pillars.subtitle),
      pillars: withOrder(
        data.growth_pillars.pillars,
        (row) => !hasText(row.label, row.description),
      ).map((row, index) => ({
        label: text(row.label),
        description: text(row.description),
        order: Number.isFinite(row.order) ? Number(row.order) : index,
        is_active: row.is_active !== false,
      })),
    },
    faith_fuels_fortune: {
      title: text(data.faith_fuels_fortune.title),
      highlights: withOrder(
        data.faith_fuels_fortune.highlights,
        (row) => !hasText(row.title, row.description),
      ).map((row, index) => ({
        title: text(row.title),
        description: text(row.description),
        order: Number.isFinite(row.order) ? Number(row.order) : index,
        is_active: row.is_active !== false,
      })),
    },
    book_a_call: {
      title: text(data.book_a_call.title),
      subtitle: text(data.book_a_call.subtitle),
      benefits: withOrder(
        data.book_a_call.benefits,
        (row) => !hasText(row.text),
      ).map((row, index) => ({
        text: text(row.text),
        order: Number.isFinite(row.order) ? Number(row.order) : index,
        is_active: row.is_active !== false,
      })),
    },
    property_ownership: {
      title: text(data.property_ownership.title),
      cta_text: text(data.property_ownership.cta_text),
      steps: withOrder(
        data.property_ownership.steps,
        (row) => !hasText(row.step_number, row.title, row.description, row.duration),
      ).map((row, index) => ({
        step_number: text(row.step_number),
        title: text(row.title),
        description: text(row.description),
        duration: text(row.duration),
        order: Number.isFinite(row.order) ? Number(row.order) : index,
        is_active: row.is_active !== false,
      })),
    },
    branded_land: {
      title: text(data.branded_land.title),
      features: withOrder(
        data.branded_land.features,
        (row) => !hasText(row.title, row.description),
      ).map((row, index) => ({
        title: text(row.title),
        description: text(row.description),
        order: Number.isFinite(row.order) ? Number(row.order) : index,
        is_active: row.is_active !== false,
      })),
    },
    faqs: {
      title: text(data.faqs.title),
      intro: text(data.faqs.intro),
      items: (data.faqs.items ?? [])
        .filter((item) => hasText(item.question, item.answer))
        .map((item) => ({
          question: text(item.question),
          answer: text(item.answer),
        })),
    },
  };
}

export function toDetailPagePatchPayload(
  form: DetailPageCreateForm | Record<string, unknown>,
) {
  const data = normalizeForm(form);

  const pillars = withOrder(
    data.growth_pillars.pillars,
    (row) => !hasText(row.label, row.description),
  ).map((row) =>
    withRowId({
      label: text(row.label),
      description: text(row.description),
      order: row.order ?? 0,
      is_active: row.is_active !== false,
      id: row.id,
    }),
  );

  const highlights = withOrder(
    data.faith_fuels_fortune.highlights,
    (row) => !hasText(row.title, row.description),
  ).map((row) =>
    withRowId({
      title: text(row.title),
      description: text(row.description),
      order: row.order ?? 0,
      is_active: row.is_active !== false,
      id: row.id,
    }),
  );

  const benefits = withOrder(
    data.book_a_call.benefits,
    (row) => !hasText(row.text),
  ).map((row) =>
    withRowId({
      text: text(row.text),
      order: row.order ?? 0,
      is_active: row.is_active !== false,
      id: row.id,
    }),
  );

  const steps = withOrder(
    data.property_ownership.steps,
    (row) => !hasText(row.step_number, row.title, row.description, row.duration),
  ).map((row) =>
    withRowId({
      step_number: text(row.step_number),
      title: text(row.title),
      description: text(row.description),
      duration: text(row.duration),
      order: row.order ?? 0,
      is_active: row.is_active !== false,
      id: row.id,
    }),
  );

  const features = withOrder(
    data.branded_land.features,
    (row) => !hasText(row.title, row.description),
  ).map((row) =>
    withRowId({
      title: text(row.title),
      description: text(row.description),
      order: row.order ?? 0,
      is_active: row.is_active !== false,
      id: row.id,
    }),
  );

  const faqItems = (data.faqs.items ?? [])
    .filter((item) => hasText(item.question, item.answer))
    .map((item) =>
      withRowId({
        question: text(item.question),
        answer: text(item.answer),
        id: item.id,
      }),
    );

  return {
    overview: {
      overview_title: text(data.overview.overview_title),
      overview_description: text(data.overview.overview_description),
    },
    virtual_tour: {
      virtual_title: text(data.virtual_tour.virtual_title),
      virtual_description: text(data.virtual_tour.virtual_description),
    },
    growth_pillars: {
      title: text(data.growth_pillars.title),
      subtitle: text(data.growth_pillars.subtitle),
      pillars,
    },
    faith_fuels_fortune: {
      title: text(data.faith_fuels_fortune.title),
      highlights,
    },
    book_a_call: {
      title: text(data.book_a_call.title),
      subtitle: text(data.book_a_call.subtitle),
      benefits,
    },
    property_ownership: {
      title: text(data.property_ownership.title),
      cta_text: text(data.property_ownership.cta_text),
      steps,
    },
    branded_land: {
      title: text(data.branded_land.title),
      features,
    },
    faqs: {
      title: text(data.faqs.title),
      intro: text(data.faqs.intro),
      items: faqItems,
    },
  };
}

function fileExtension(file: File): string {
  const name = (file.name || "").split(/[/\\]/).pop() || "";
  const ext = name.includes(".") ? name.slice(name.lastIndexOf(".")) : "";
  if (ext && /^\.[a-zA-Z0-9]{1,8}$/.test(ext)) return ext;
  const type = file.type.split("/")[1];
  if (type && /^[a-zA-Z0-9]{1,8}$/.test(type)) return `.${type}`;
  return ".png";
}

function cloneUpload(file: File, key: string): File {
  const unique =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const filename = `${key.replace(/[^\w]+/g, "_")}_${unique}${fileExtension(file)}`;
  return new File([file], filename, {
    type: file.type || "image/png",
    lastModified: file.lastModified,
  });
}

function appendFile(formData: FormData, key: string, value: unknown) {
  if (typeof File === "undefined" || !(value instanceof File) || value.size <= 0) {
    return;
  }
  const upload = cloneUpload(value, key);
  formData.append(key, upload, upload.name);
}

function appendDetailPageFiles(formData: FormData, form: DetailPageCreateForm) {
  appendFile(formData, "main_image", form.media.main_image);
  appendFile(formData, "project_logo", form.media.project_logo);
  appendFile(formData, "spotlight_image", form.media.spotlight_image);
  appendFile(formData, "landmark_image", form.media.landmark_image);

  (form.media.property_images ?? []).forEach((file) => {
    appendFile(formData, "property_images", file);
  });

  amenityRows(form).forEach((row, index) => {
    appendFile(formData, `amenities_${index}_image`, row.image);
  });

  withOrder(
    form.growth_pillars.pillars,
    (row) => !hasText(row.label, row.description) && !(row.image instanceof File),
  ).forEach((row, index) => {
    appendFile(formData, `growth_pillars_${index}_image`, row.image);
  });

  withOrder(
    form.faith_fuels_fortune.highlights,
    (row) => !hasText(row.title, row.description) && !(row.image instanceof File),
  ).forEach((row, index) => {
    appendFile(formData, `investment_highlights_${index}_image`, row.image);
  });

  withOrder(
    form.branded_land.features,
    (row) =>
      !hasText(row.title, row.description) &&
      !(row.icon instanceof File) &&
      !(row.image instanceof File),
  ).forEach((row, index) => {
    appendFile(formData, `legacy_features_${index}_icon`, row.icon);
    appendFile(formData, `legacy_features_${index}_image`, row.image);
  });
}

function appendJson(formData: FormData, key: string, value: unknown) {
  formData.append(key, JSON.stringify(value));
}

function appendDetailPageJson(
  formData: FormData,
  json: ReturnType<typeof toDetailPageCreatePayload>,
) {
  appendJson(formData, "property", json.property);
  appendJson(formData, "overview", json.overview);
  appendJson(formData, "virtual_tour", json.virtual_tour);
  appendJson(formData, "amenities", json.amenities ?? []);
  appendJson(formData, "growth_pillars", json.growth_pillars);
  appendJson(formData, "faith_fuels_fortune", json.faith_fuels_fortune);
  appendJson(formData, "book_a_call", json.book_a_call);
  appendJson(formData, "property_ownership", json.property_ownership);
  appendJson(formData, "branded_land", json.branded_land);
  appendJson(formData, "faqs", json.faqs);
}

export function toDetailPageCreateFormData(
  form: DetailPageCreateForm | Record<string, unknown>,
) {
  const data = normalizeForm(form);
  const formData = new FormData();
  appendDetailPageJson(formData, toDetailPageCreatePayload(data));
  appendDetailPageFiles(formData, data);
  return formData;
}

export function toDetailPageUpdateFormData(
  form: DetailPageCreateForm | Record<string, unknown>,
) {
  const data = normalizeForm(form);
  const createJson = toDetailPageCreatePayload(data);
  const patchJson = toDetailPagePatchPayload(data);
  const formData = new FormData();
  appendDetailPageJson(formData, {
    ...createJson,
    overview: patchJson.overview,
    virtual_tour: patchJson.virtual_tour,
    growth_pillars: patchJson.growth_pillars,
    faith_fuels_fortune: patchJson.faith_fuels_fortune,
    book_a_call: patchJson.book_a_call,
    property_ownership: patchJson.property_ownership,
    branded_land: patchJson.branded_land,
    faqs: patchJson.faqs,
  });
  appendDetailPageFiles(formData, data);
  return formData;
}
