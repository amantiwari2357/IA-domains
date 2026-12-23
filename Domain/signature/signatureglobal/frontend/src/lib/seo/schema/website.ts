import AppInfo from "@/utils/web-meta";

const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: AppInfo.name,
    url: AppInfo.mainUrl,
    
    potentialAction: {
      "@type": "SearchAction",
      target: `${AppInfo.mainUrl}/real-estate-in/india?search={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

export default websiteSchema;