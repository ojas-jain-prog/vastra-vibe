import { getNewArrivals } from "../../sanity/lib/client";
import ProductCard from "../../components/ProductCard";

export const metadata = {
  title: "Atelier New Arrivals | Vastra Vibe",
  description: "Discover the latest designer Indian ethnic wear creations fresh from our design atelier.",
};

export default async function NewArrivalsPage() {
  const newArrivals = await getNewArrivals();

  return (
    <div className="bg-brand-bg min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.35em] text-brand-gold uppercase font-semibold">
            Fresh from the Loom
          </span>
          <h1 className="font-heading text-4xl md:text-5xl tracking-[0.2em] font-light mt-2 text-brand-ivory">
            NEW ARRIVALS
          </h1>
          <div className="h-[1px] w-20 bg-brand-gold/30 mx-auto mt-4 mb-6" />
          <p className="text-xs text-brand-muted font-light leading-relaxed">
            Discover the newest sarees and luxury suits fresh from the Vastra Vibe atelier. Highly limited production runs to preserve your unique identity.
          </p>
        </div>

        {/* Catalog Grid */}
        {newArrivals.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {newArrivals.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-brand-gold/10">
            <p className="text-xs text-brand-muted uppercase tracking-wider">
              No new arrivals are currently listed. Check back soon.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
