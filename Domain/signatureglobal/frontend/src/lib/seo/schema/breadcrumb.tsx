import AppInfo from "@/utils/web-meta";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";

export type BreadcrumbItem = {
  name: string;
  link: string;
};

function breadcrumbSchema(breadcrumb: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumb.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${AppInfo.mainUrl}${item.link}`,
    })),
  };
}

export default function SchemaScript({ breadcrumb }: { breadcrumb: BreadcrumbItem[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(breadcrumbSchema(breadcrumb)),
      }}
    />
  );
}

export function BreadcrumbComponent({ breadcrumb, color = "gray-700" }: { breadcrumb: BreadcrumbItem[], color?: string }) {
  if (!breadcrumb || breadcrumb.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb">
      <SchemaScript breadcrumb={breadcrumb} />
      <ol
        id="breadcrumb"
        className={`flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-[14px] font-[400] text-${color} font-poppins mb-4`}
      >
        {breadcrumb.map((item, index) => {
          const isLast = index === breadcrumb.length - 1;

          return (
            <li key={index} className="flex items-center gap-2">
              {isLast ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <Link href={item.link}>{item.name}</Link>
              )}

              {!isLast && (
                <FontAwesomeIcon
                  icon={faChevronRight}
                  className={`text-${color}`}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};