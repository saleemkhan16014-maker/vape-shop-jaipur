import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  priority?: boolean;
  variant?: "header" | "footer";
}

export function BrandLogo({ priority = false, variant = "header" }: BrandLogoProps) {
  const sizeClasses =
    variant === "footer"
      ? "h-16 w-auto sm:h-20"
      : "h-12 w-auto sm:h-14";

  return (
    <Link
      href="/"
      aria-label="Vape Shop Jaipur Home"
      className="group inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
    >
      <Image
        src="/images/vape-shop-jaipur-logo.png"
        alt="Vape Shop Jaipur official logo"
        width={78}
        height={60}
        priority={priority}
        className={`${sizeClasses} object-contain object-left transition-transform duration-200 group-hover:scale-[1.03]`}
      />
    </Link>
  );
}
