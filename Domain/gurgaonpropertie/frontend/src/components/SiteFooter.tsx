import Link from "next/link";
import { site, siteUrl } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-blue-400 bg-[#005cb9] text-blue-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <p className="text-lg font-extrabold text-white">
            {site.name}
            <span className="text-[#ffcc00]">.com</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-blue-200">{site.tagline}.</p>
        </div>
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-white">Explore</p>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-[#ffcc00]" href="/projects/">All Projects</Link></li>
            <li><Link className="hover:text-[#ffcc00]" href="/about/">About Us</Link></li>
            <li><Link className="hover:text-[#ffcc00]" href="/contact/">Contact</Link></li>
            <li><Link className="hover:text-[#ffcc00]" href="/privacy/">Privacy Policy</Link></li>
            <li><Link className="hover:text-[#ffcc00]" href="/disclaimer/">Disclaimer</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-white">Contact</p>
          <ul className="space-y-2 text-sm text-blue-200">
            <li><a className="hover:text-[#ffcc00]" href={site.phoneHref}>{site.phoneDisplay}</a></li>
            <li><a className="hover:text-[#ffcc00]" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li>{site.address}</li>
            <li>{site.officeHours}</li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-white">Disclaimer</p>
          <p className="text-xs leading-relaxed text-blue-300">
            {site.name} is an independent property information portal. Listings are compiled
            from publicly available sources and developer disclosures. Verify RERA
            registration, pricing and availability before any booking.
          </p>
        </div>
      </div>
      <div className="border-t border-blue-400 py-4 text-center text-xs text-blue-200">
        © {new Date().getFullYear()} {site.legalName} · All rights reserved ·{" "}
        <a className="hover:text-[#ffcc00]" href="https://investorsavenue.co.in">Powered by Investors Avenue</a>
      </div>
    </footer>
  );
}
