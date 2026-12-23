import Image from "next/image";
import m3mLogo from "@assets/m3m-logo.png";

export function BrandLogo({
  className = "h-8 w-auto",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={m3mLogo}
      alt="M3M"
      className={className}
      height={32}
      priority={priority}
    />
  );
}
