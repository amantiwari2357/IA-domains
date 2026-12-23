import AppInfo from "@/utils/web-meta";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",

  name: AppInfo.name,
  url: AppInfo.mainUrl,
  logo: AppInfo.image,
  image: AppInfo.image,

  email: AppInfo.email,
  telephone: AppInfo.phone,

  sameAs: [
    AppInfo.facebookUrl,
    AppInfo.instagramUrl,
    AppInfo.twitterUrl,
    AppInfo.linkedinUrl,
    AppInfo.youtubeUrl,
  ].filter(Boolean),

  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: AppInfo.phone,
      contactType: "customer service",
      areaServed: AppInfo.country, 
      availableLanguage: ["en"],
    },
  ],

  
  address: AppInfo.city
    ? {
        "@type": "PostalAddress",
        addressLocality: AppInfo.city,
        addressCountry: AppInfo.country,
      }
    : undefined,

  geo: AppInfo.latitude && AppInfo.longitude
    ? {
        "@type": "GeoCoordinates",
        latitude: AppInfo.latitude,
        longitude: AppInfo.longitude,
      }
    : undefined,
};

export default organizationSchema;