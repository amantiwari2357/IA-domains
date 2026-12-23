import Image from "next/image";
import brandLogo from "@assets/elan-logo.png";

export function BrandLogo({
  className = "h-8 w-auto",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={brandLogo}
      alt="Elan"
      className={className}
      height={32}
      priority={priority}
    />
  );
}
