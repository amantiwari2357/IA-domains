import type { Metadata } from "next";
import NotFoundPage from "@/components/common/NotFoundPage.client";
import AppInfo from "@/utils/web-meta";

export const metadata: Metadata = {
  title: "Page not found",
  description: `The page you are looking for does not exist on ${AppInfo.name}.`,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <NotFoundPage />;
}
