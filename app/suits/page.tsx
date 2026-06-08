import Link from "next/link";
import { getProducts } from "../../sanity/lib/client";
import ProductCard from "../../components/ProductCard";

export const metadata = {
  title: "Luxury Suits & Anarkalis | Vastra Vibe",
  description: "Browse the curated designer suit sets, Anarkalis, and kurtas by Vastra Vibe.",
};

interface PageProps {
  searchParams: Promise<{ collection?: string }>;
}

export default async function SuitsPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const activeCollection = resolvedParams.collection || "all";

  const allProducts = await getProducts();

  // Filter for suits (name contains suit, anarkali, or kurta)
  const suits = allProducts.filter(
    (p) =>
      p.name.toLowerCase().includes("suit") ||
      p.name.toLowerCase().includes("anarkali") ||
      p.name.toLowerCase().includes("kurta") ||
      p.slug.toLowerCase().includes("suit") ||
      p.slug.toLowerCase().includes("anarkali") ||
      p.slug.toLowerCase().includes("kurta")
  );

  // Filter by collection if specified
  const filteredSuits =
    activeCollection === "all"
      ? suits
      : suits.filter((p) => p.collectionSlug === activeCollection);

  const collectionsList = [
    { name: "All Suits", slug: "all" },
    { name: "Aura Collection", slug: "aura-collection" },
    { name: "Desi Girl", slug: "desi-girl-collection" },
    { name: "Wedding Edit", slug: "wedding-edit" },
    { name: "Festive Edit", slug: "festive-edit" },
  ];

  return (
    <div className="bg-brand-bg min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.35em] text-brand-gold uppercase font-semibold">
            Elegant Silhouettes
          </span>
          <h1 className="font-heading text-4xl md:text-5xl tracking-[0.2em] font-light mt-2 text-brand-ivory">
            LUXURY SUITS
          </h1>
          <div className="h-[1px] w-20 bg-brand-gold/30 mx-auto mt-4 mb-6" />
          <p className="text-xs text-brand-muted font-light leading-relaxed">
            From regal Anarkalis to raw silk straight sets, handcrafted with fine zari, tilla, and zardozi embroidery.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mb-16 border-b border-brand-gold/15 pb-6">
          {collectionsList.map((col) => (
            <Link
              key={col.slug}
              href={col.slug === "all" ? "/suits" : `/suits?collection=${col.slug}`}
              className={`text-[10px] uppercase tracking-[0.2em] font-body transition-all duration-300 pb-2 relative ${
                activeCollection === col.slug
                  ? "text-brand-gold font-medium"
                  : "text-brand-ivory/60 hover:text-brand-gold"
              }`}
            >
              {col.name}
              {activeCollection === col.slug && (
                <span className="absolute bottom-[-1px] left-0 right-0 h-[1px] bg-brand-gold" />
              )}
            </Link>
          ))}
        </div>

        {/* Catalog Grid */}
        {filteredSuits.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSuits.map((suit) => (
              <ProductCard key={suit._id} product={suit} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-brand-gold/10">
            <p className="text-xs text-brand-muted uppercase tracking-wider">
              No suit ensembles found in this collection edit.
            </p>
            <Link
              href="/suits"
              className="text-[10px] uppercase tracking-[0.2em] text-brand-gold mt-4 inline-block hover:text-brand-ivory"
            >
              View All Suits
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
