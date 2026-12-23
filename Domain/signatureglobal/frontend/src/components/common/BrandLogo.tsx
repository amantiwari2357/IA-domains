import Image from "next/image";

export function BrandLogo({
  className = "h-8 w-auto",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/images/sg-logo-main.svg"
      alt="Signature Global"
      className={className}
      width={140}
      height={32}
      priority={priority}
      loading={priority ? "eager" : undefined}
    />
  );
}
