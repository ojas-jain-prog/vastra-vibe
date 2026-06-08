import Link from "next/link";
import Image from "next/image";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { name, slug, collectionName, price, images, available, newArrival } = product;

  // Format currency to Indian Rupees
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const mainImage = images[0] || "/images/hero-home.jpg";

  return (
    <Link
      href={`/products/${slug}`}
      className="group flex flex-col h-full bg-brand-bg border border-brand-gold/10 hover:border-brand-gold/40 transition-all duration-500 overflow-hidden relative"
    >
      {/* Badges Overlay */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {newArrival && (
          <span className="bg-brand-gold text-brand-bg text-[8px] uppercase tracking-[0.2em] px-2.5 py-1 font-semibold">
            New Arrival
          </span>
        )}
        {!available && (
          <span className="bg-brand-maroon text-brand-ivory text-[8px] uppercase tracking-[0.2em] px-2.5 py-1 font-semibold">
            Sold Out
          </span>
        )}
      </div>

      {/* Image Container with Luxury Zoom Hover */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-900/40">
        <Image
          src={mainImage}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          priority={newArrival}
        />
        {/* Subtle dark overlay that lightens on hover */}
        <div className="absolute inset-0 bg-brand-bg/10 group-hover:bg-transparent transition-colors duration-500" />
      </div>

      {/* Details Area */}
      <div className="flex flex-col flex-grow p-5 border-t border-brand-gold/5 bg-brand-bg/50 backdrop-blur-sm z-10">
        <span className="text-[9px] uppercase tracking-[0.25em] text-brand-gold mb-1.5 font-medium">
          {collectionName}
        </span>
        <h3 className="font-heading text-base text-brand-ivory tracking-wide mb-2 line-clamp-1 group-hover:text-brand-gold transition-colors duration-300">
          {name}
        </h3>
        
        {/* Price & Action */}
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-brand-gold/5">
          <span className="font-body text-xs tracking-wider text-brand-ivory/90">
            {formatPrice(price)}
          </span>
          <span className="text-[9px] uppercase tracking-[0.2em] text-brand-gold group-hover:translate-x-1.5 transition-transform duration-300 flex items-center gap-1">
            {available ? "View Ensemble" : "Enquire"} →
          </span>
        </div>
      </div>
    </Link>
  );
}
