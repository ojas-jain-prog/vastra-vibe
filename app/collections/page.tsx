import Link from "next/link";
import Image from "next/image";
import { getCollections } from "../../sanity/lib/client";

export const metadata = {
  title: "Bespoke Collections | Vastra Vibe",
  description: "Browse the curated editorial edits of Vastra Vibe. Discover unique themes and custom craftsmanship.",
};

export default async function CollectionsPage() {
  const collections = await getCollections();

  // Custom collection routing logic based on slug
  const getCollectionLink = (slug: string) => {
    if (slug === "new-arrivals") return "/new-arrivals";
    if (slug === "wedding-edit" || slug === "festive-edit" || slug === "aura-collection") {
      // These are saree & suit categories, we can link them to sarees or suits with search/filter or just standard catalog pages
      if (slug === "aura-collection") return "/sarees?collection=aura-collection";
    }
    // Default fallback: check if it's mostly sarees or suits
    if (slug.includes("suit")) return "/suits";
    return `/sarees?collection=${slug}`;
  };

  return (
    <div className="bg-brand-bg text-brand-ivory min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] tracking-[0.35em] text-brand-gold uppercase font-semibold">
            Bespoke Portfolios
          </span>
          <h1 className="font-heading text-4xl md:text-6xl tracking-[0.2em] font-light mt-2 text-brand-ivory uppercase">
            The Collections
          </h1>
          <div className="h-[1px] w-20 bg-brand-gold/30 mx-auto mt-4 mb-6" />
          <p className="text-xs text-brand-muted font-light leading-relaxed">
            Every collection reflects a distinct mood and craftsmanship tradition. Browse our current curation, designed for celebratory elegance and timeless heritage.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((col) => {
            const link = getCollectionLink(col.slug);
            const coverImage = col.coverImage || "/images/hero-home.jpg";
            return (
              <Link
                key={col._id}
                href={link}
                className="group relative aspect-[3/4] flex flex-col justify-end p-8 border border-brand-gold/15 overflow-hidden"
              >
                {/* Background Image */}
                <Image
                  src={coverImage}
                  alt={col.name}
                  fill
                  className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105 brightness-[0.6] group-hover:brightness-[0.4]"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/20 to-transparent z-0" />
                
                {/* Text Details */}
                <div className="relative z-10 w-full transition-transform duration-500 transform group-hover:translate-y-[-10px]">
                  <span className="text-[9px] tracking-[0.3em] text-brand-gold uppercase font-medium block mb-1">
                    Explore Edit
                  </span>
                  <h2 className="font-heading text-xl md:text-2xl tracking-[0.15em] text-brand-ivory mb-2 font-light uppercase">
                    {col.name}
                  </h2>
                  <p className="text-[11px] text-brand-muted font-light leading-relaxed line-clamp-2 mb-4 group-hover:opacity-100 transition-opacity duration-500">
                    {col.description}
                  </p>
                  <span className="text-[9px] tracking-[0.25em] text-brand-gold uppercase font-semibold border-b border-brand-gold/30 pb-0.5 group-hover:border-brand-gold transition-colors">
                    View Ensembles →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
