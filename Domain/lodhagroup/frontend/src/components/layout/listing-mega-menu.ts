import { PROPERTY_TYPES } from "@/schema/properties.schema";
import { HEADER_DEFAULT_CITY } from "@/lib/constants";
import { buildPropertyListingHref } from "@/lib/property-listing";

export type ListingMegaMenuFormat = {
  purpose: string;
  label: string;
  sections: {
    title: string;
    slug: string;
    items: { label: string; slug: string; href: string }[];
  }[];
};

export const LISTING_MENU_TYPES = [
  { listingType: "Sale", label: "Sell" },
  { listingType: "Rent", label: "Rent" },
  { listingType: "Lease", label: "Lease" },
  { listingType: "Resell", label: "Resell" },
] as const;

export function categorySlug(label: string) {
  return label
    .toLowerCase()
    .trim()
    .replace(/\s*\/\s*/g, "-")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

export const LISTING_MEGA_MENU_FORMAT: ListingMegaMenuFormat[] = LISTING_MENU_TYPES.map(
  (entry) => ({
    purpose: entry.listingType.toLowerCase(),
    label: entry.label,
    sections: PROPERTY_TYPES.map((propertyType) => ({
      title: propertyType.label,
      slug: propertyType.value,
      items: propertyType.categories.map((subcategory) => {
        const subtype = categorySlug(subcategory);
        const href = buildPropertyListingHref(HEADER_DEFAULT_CITY, {
          listing_type: entry.listingType,
          property_type: propertyType.value,
          
          property_subtype: subcategory,
        });
        return {
          label: `${subcategory} for ${entry.listingType}`,
          slug: subtype,
          href,
        };
      }),
    })),
  }),
);
