import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  priority?: boolean;
}

export function BrandLogo({ priority = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="Vape Shop Jaipur Home"
      className="group inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
    >
      <Image
        src="/images/vape-shop-jaipur-logo.png"
        alt="Vape Shop Jaipur official logo"
        width={256}
        height={60}
        priority={priority}
        className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] sm:h-11"
      />
    </Link>
  );
}
