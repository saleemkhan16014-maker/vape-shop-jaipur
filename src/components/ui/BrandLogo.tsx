import Link from "next/link";

interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="Vape Shop Jaipur Home"
      className="group inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-orange-500/40 bg-gradient-to-br from-orange-500/20 via-zinc-900 to-black shadow-[0_0_16px_rgba(255,107,0,0.28)]">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-orange-400 transition-transform duration-200 group-hover:scale-105"
        >
          <path
            d="M9 3h6v3H9V3Zm-1 5h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="14" r="1.5" fill="currentColor" />
          <path
            d="M17.5 4.5l1-1.5 1 1.5 1.5 1-1.5 1-1 1.5-1-1.5-1.5-1 1.5-1Z"
            fill="#FF8C1A"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-base font-extrabold tracking-tight text-white sm:text-lg">
          vape shop<span className="text-orange-500">.</span>
        </span>
        {!compact && (
          <span className="mt-0.5 text-[10px] font-bold tracking-[0.26em] text-orange-400 uppercase">
            JAIPUR
          </span>
        )}
      </span>
    </Link>
  );
}
