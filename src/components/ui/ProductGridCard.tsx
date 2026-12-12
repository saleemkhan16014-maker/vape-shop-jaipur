import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import {
  formatInr,
  getSavingsAmount,
  type ProductItem,
} from "@/config/catalog";
import { getWhatsappHref } from "@/config/seo";

interface ProductGridCardProps {
  product: ProductItem;
}

export function ProductGridCard({ product }: ProductGridCardProps) {
  const savings = getSavingsAmount(product);
  const whatsappHref = getWhatsappHref(
    `Hello Vape Shop Jaipur, I want to order ${product.name} (${formatInr(
      product.price
    )}) for Jaipur delivery.`
  );

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#0B0B10] p-2.5 transition duration-200 hover:border-orange-500/55 sm:p-3.5">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-square w-full overflow-hidden rounded-xl bg-[#060608]"
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {savings > 0 ? (
          <span className="absolute top-2 left-2 rounded-full bg-orange-500 px-2 py-0.5 text-[10px] font-extrabold text-black shadow sm:top-3 sm:left-3 sm:px-3 sm:py-1 sm:text-[11px]">
            Save {formatInr(savings)}
          </span>
        ) : (
          product.badge && (
            <span className="absolute top-2 left-2 rounded-full bg-orange-500 px-2 py-0.5 text-[10px] font-extrabold text-black shadow sm:top-3 sm:left-3 sm:px-3 sm:py-1 sm:text-[11px]">
              {product.badge}
            </span>
          )
        )}
        <span className="absolute top-2 right-2 max-w-[44%] truncate rounded-full border border-zinc-700/80 bg-black/80 px-2 py-0.5 text-[9px] font-bold tracking-wider text-zinc-100 uppercase backdrop-blur-sm sm:top-3 sm:right-3 sm:px-3 sm:py-1 sm:text-[10px]">
          {product.brand}
        </span>
      </Link>

      <div className="mt-2.5 flex flex-1 flex-col justify-between sm:mt-3.5">
        <div>
          <h3
            title={product.name}
            className="truncate text-xs font-bold text-white transition group-hover:text-orange-400 sm:text-[15px]"
          >
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>

          <div className="mt-1 flex flex-wrap items-baseline gap-1.5 sm:mt-1.5 sm:gap-2.5">
            <span className="text-base font-extrabold text-orange-500 sm:text-xl">
              {formatInr(product.price)}
            </span>
            {product.comparePrice && product.comparePrice > product.price && (
              <span className="text-[11px] font-medium text-zinc-500 line-through sm:text-xs">
                {formatInr(product.comparePrice)}
              </span>
            )}
          </div>
        </div>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-orange-500 px-3 py-2 text-[11px] font-extrabold text-black transition hover:bg-orange-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 sm:mt-3.5 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs"
        >
          <MessageCircle className="h-3 w-3 shrink-0 fill-black sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          <span>Chat on WhatsApp</span>
        </a>
      </div>
    </article>
  );
}
