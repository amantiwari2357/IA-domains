import type { Project } from "@/site/lib/projects";

export type SubtypeOption = {
  key: string;
  label: string;
};

export type ProjectTypeDefinition = {
  key: "residential" | "commercial";
  label: string;
  badge: string;
  subtypes: readonly SubtypeOption[];
};

// Strictly 2 primary Project Types: Residential and Commercial
export const PROJECT_TYPES_DATA: readonly ProjectTypeDefinition[] = [
  {
    key: "residential",
    label: "Residential",
    badge: "Living",
    subtypes: [
      { key: "all", label: "All Residential" },
      { key: "apartments", label: "Luxury Apartments" },
      { key: "penthouses", label: "Penthouses & Sky Villas" },
      { key: "independent_floors", label: "Independent Floors" },
      { key: "villas", label: "Luxury Villas & Mansions" },
      { key: "branded_residences", label: "Branded Residences" },
      { key: "plots", label: "Plotted Developments" },
      { key: "serviced_apartments", label: "Serviced Apartments" },
    ],
  },
  {
    key: "commercial",
    label: "Commercial",
    badge: "Business",
    subtypes: [
      { key: "all", label: "All Commercial" },
      { key: "retail", label: "High-Street Retail & Shops" },
      { key: "office_spaces", label: "Office Spaces & Suites" },
      { key: "sco_plots", label: "SCO Plots (Shop-Cum-Office)" },
      { key: "food_court", label: "Food Court & Dining" },
      { key: "multiplex", label: "Multiplex & Entertainment" },
      { key: "coworking", label: "Co-Working & Flex Spaces" },
      { key: "it_parks", label: "IT / Tech Parks" },
    ],
  },
] as const;

export const PRIMARY_TYPE_OPTIONS = [
  { key: "all", label: "All Projects" },
  { key: "residential", label: "Residential" },
  { key: "commercial", label: "Commercial" },
] as const;

export const PROJECT_STATUS_OPTIONS = [
  { key: "all", label: "All Status", dotClasses: "bg-white/60" },
  { key: "ongoing", label: "Ongoing", dotClasses: "bg-emerald-400" },
  { key: "new_launch", label: "New Launch", dotClasses: "bg-purple-400" },
  { key: "under_construction", label: "Under Construction", dotClasses: "bg-amber-400" },
  { key: "upcoming", label: "Upcoming", dotClasses: "bg-cyan-400" },
  { key: "delivered", label: "Ready To Move", dotClasses: "bg-blue-400" },
] as const;

export function normalizeUrlTypeAndSubtype(
  rawType: string | null,
  rawSubtype: string | null,
): { type: string; subtype: string } {
  const t = (rawType || "all").trim().toLowerCase();
  const s = (rawSubtype || "all").trim().toLowerCase();
  if (t === "office_space" || t === "office" || t === "retail") {
    return {
      type: "commercial",
      subtype:
        s && s !== "all"
          ? s
          : t === "office_space" || t === "office"
            ? "office_spaces"
            : "retail",
    };
  }
  if (t !== "all" && t !== "residential" && t !== "commercial") {
    return { type: "all", subtype: "all" };
  }
  return { type: t || "all", subtype: s || "all" };
}

export function matchProjectType(p: Project, targetKey: string): boolean {
  if (!targetKey || targetKey === "all") return true;
  const key = targetKey.toLowerCase().replace(/[-_ ]+/g, "");
  const pType = (p.property_type || "").toLowerCase().replace(/[-_ ]+/g, "");
  const pCat = (p.category || "").toLowerCase().replace(/[-_ ]+/g, "");

  if (key === "residential") {
    if (pType === "residential") return true;
    if (
      pType === "commercial" ||
      pType.includes("office") ||
      pType.includes("retail") ||
      pType.includes("sco")
    ) {
      return false;
    }
    return pCat.includes("residential") || pCat.includes("masterdevelopment");
  }

  if (key === "commercial" || key === "officespace" || key === "office") {
    if (pType === "residential") return false;
    return (
      pType === "commercial" ||
      pCat.includes("commercial") ||
      pCat.includes("retail") ||
      pType.includes("office") ||
      pType.includes("retail") ||
      pType.includes("sco")
    );
  }

  return pType === key || pCat === key;
}

export function matchProjectSubtype(
  p: Project,
  _targetType: string,
  targetSubtype: string,
): boolean {
  if (!targetSubtype || targetSubtype === "all") return true;
  const sub = targetSubtype.toLowerCase().replace(/[-_ ]+/g, "");
  const pSub = (p.property_subtype || "").toLowerCase().replace(/[-_ ]+/g, "");
  const pCfg = (p.configuration || "").toLowerCase();
  const pName = (p.name || "").toLowerCase();
  const pSlug = (p.slug || "").toLowerCase();
  const pTag = (p.tagline || "").toLowerCase();
  const pDesc = (p.description || "").toLowerCase();
  const text = `${pName} ${pSlug} ${pTag} ${pDesc} ${pCfg} ${pSub}`;

  // Residential subtypes
  if (sub === "penthouse" || sub === "penthouses") {
    return (
      text.includes("penthouse") ||
      text.includes("sky villa") ||
      text.includes("skysuites") ||
      text.includes("panorama")
    );
  }
  if (sub === "independentfloor" || sub === "independentfloors") {
    return (
      text.includes("independent floor") ||
      text.includes("low-rise") ||
      text.includes("low rise") ||
      text.includes("soulitude") ||
      text.includes("antalya")
    );
  }
  if (sub === "villas" || sub === "luxuryvillas" || sub === "mansions") {
    return text.includes("villa") || text.includes("mansion");
  }
  if (sub === "brandedresidences" || sub === "branded") {
    return (
      text.includes("branded residence") ||
      text.includes("brabus") ||
      text.includes("franck muller") ||
      text.includes("elie saab") ||
      text.includes("jacob")
    );
  }
  if (sub === "plots" || sub === "plotted" || sub === "plotteddevelopments") {
    return (
      text.includes("plotted") ||
      text.includes("industrial plot") ||
      text.includes("residential plot") ||
      text.includes("city of dreams") ||
      text.includes("innovation park")
    );
  }
  if (sub === "apartments" || sub === "luxuryapartments") {
    return (
      text.includes("apartment") ||
      text.includes("residences") ||
      text.includes("bhk") ||
      text.includes("woodshire") ||
      text.includes("merlin") ||
      text.includes("crown") ||
      text.includes("skywalk") ||
      text.includes("latitude") ||
      text.includes("golf hills")
    );
  }
  if (sub === "servicedapartments" || sub === "studioapartments" || sub === "studio") {
    return text.includes("serviced apartment") || text.includes("studio");
  }

  // Commercial subtypes (including Office Spaces)
  if (sub === "retail" || sub === "retailshops") {
    return (
      text.includes("retail") ||
      text.includes("shop") ||
      text.includes("high-street") ||
      text.includes("high street") ||
      text.includes("cullinan") ||
      text.includes("capital walk") ||
      text.includes("avenue")
    );
  }
  if (
    sub === "officespaces" ||
    sub === "officespace" ||
    sub === "corporatetowers" ||
    sub === "commercialoffice" ||
    sub === "gradea"
  ) {
    return (
      text.includes("office") ||
      text.includes("corporate") ||
      text.includes("ifc") ||
      text.includes("cfc") ||
      text.includes("financial center") ||
      text.includes("financial centre") ||
      text.includes("workplace")
    );
  }
  if (sub === "scoplots" || sub === "sco") {
    return (
      text.includes("sco") ||
      text.includes("shop cum office") ||
      text.includes("shop-cum-office")
    );
  }
  if (sub === "foodcourt" || sub === "dining") {
    return (
      text.includes("food court") ||
      text.includes("restaurant") ||
      text.includes("dining") ||
      text.includes("jewel") ||
      text.includes("paragon") ||
      text.includes("f&b")
    );
  }
  if (sub === "multiplex" || sub === "entertainment") {
    return (
      text.includes("multiplex") ||
      text.includes("cinema") ||
      text.includes("entertainment") ||
      text.includes("broadway")
    );
  }
  if (sub === "coworking") {
    return text.includes("co-working") || text.includes("coworking") || text.includes("flex space");
  }
  if (sub === "itparks") {
    return text.includes("it park") || text.includes("tech park");
  }

  return pSub.includes(sub) || text.includes(sub);
}

export function matchProjectStatus(p: Project, targetKey: string): boolean {
  if (!targetKey || targetKey === "all") return true;
  const key = targetKey.toLowerCase().replace(/[-_ ]+/g, "");
  const isSold = Boolean(p.sold_property);
  const pStatus = (p.status || "").toLowerCase().replace(/[-_ ]+/g, "");
  const pPosession = (p.posession || p.posessionLabel || "")
    .toLowerCase()
    .replace(/[-_ ]+/g, "");

  if (key === "delivered" || key === "readytomove") {
    return (
      isSold ||
      pStatus === "delivered" ||
      pPosession.includes("ready") ||
      pPosession.includes("move") ||
      pPosession.includes("delivered")
    );
  }
  if (key === "newlaunch") {
    return !isSold && (pPosession.includes("newlaunch") || pPosession.includes("launch"));
  }
  if (key === "underconstruction") {
    return (
      !isSold &&
      (pPosession.includes("underconstruction") || pPosession.includes("construction"))
    );
  }
  if (key === "upcoming") {
    return !isSold && (pPosession.includes("upcoming") || pPosession.includes("soon"));
  }
  if (key === "ongoing") {
    return !isSold && !pPosession.includes("ready") && !pPosession.includes("delivered");
  }
  return true;
}

export function getAvailableSubtypesForType(
  projects: Project[],
  typeKey: string,
): (SubtypeOption & { count: number })[] {
  const def = PROJECT_TYPES_DATA.find((t) => t.key === typeKey);
  if (!def) return [];
  const relevant = projects.filter((p) => matchProjectType(p, typeKey));
  if (relevant.length === 0) return [];

  const result: (SubtypeOption & { count: number })[] = [];
  for (const sub of def.subtypes) {
    if (sub.key === "all") {
      result.push({ ...sub, count: relevant.length });
      continue;
    }
    const count = relevant.filter((p) =>
      matchProjectSubtype(p, typeKey, sub.key),
    ).length;
    if (count > 0) {
      result.push({ ...sub, count });
    }
  }
  return result;
}
