import Header from "@/site/components/Header";
import Footer from "@/site/components/Footer";
import AboutPageClient from "@/site/components/about/AboutPageClient";

export const metadata = {
  title: { absolute: "About Us | Elan Group" },
  description:
    "Since 2013, Elan Group has set new benchmarks in real estate with high-end commercial, residential & hospitality masterpieces across India.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-16 lg:pt-[72px]">
        <AboutPageClient />
      </main>
      <Footer />
    </>
  );
}
