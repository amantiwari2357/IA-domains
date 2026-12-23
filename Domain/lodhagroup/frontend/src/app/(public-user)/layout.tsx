import SiteShell from "@/site/components/SiteShell";

export default function PublicUserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteShell>{children}</SiteShell>;
}
