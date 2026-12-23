import AboutPageClient from "@/site/components/about/AboutPageClient";

export const metadata = {
  title: { absolute: "About Us | M3M India" },
  description:
    "Discover M3M India — iconic luxury real estate developer shaping residences, retail, and commercial landmarks across Gurugram, Delhi NCR, and Noida.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="pt-16 lg:pt-[72px]">
      <AboutPageClient />
    </main>
  );
}
