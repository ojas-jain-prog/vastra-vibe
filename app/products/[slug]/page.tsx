import Link from "next/link";
import { getProductBySlug, getProductsByCollection } from "../../../sanity/lib/client";
import ImageGallery from "../../../components/ImageGallery";
import ProductCard from "../../../components/ProductCard";
import { MessageSquare, Heart, Shield, RefreshCw, Ruler } from "lucide-react";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Dynamic SEO metadata generation
export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params;
  const product = await getProductBySlug(resolvedParams.slug);

  if (!product) {
    return {
      title: "Product Not Found | Vastra Vibe",
    };
  }

  return {
    title: `${product.name} | ${product.collectionName} | Vastra Vibe`,
    description: product.description.slice(0, 160),
    openGraph: {
      title: `${product.name} | Vastra Vibe`,
      description: product.description,
      images: [
        {
          url: product.images[0] || "/images/hero-home.jpg",
          width: 800,
          height: 1000,
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const product = await getProductBySlug(resolvedParams.slug);

  if (!product) {
    notFound();
  }

  const { name, price, description, fabricDetails, images, available, collectionName, collectionSlug } = product;

  // Format currency to Indian Rupees
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Prefilled WhatsApp inquiry link
  const whatsappBaseUrl = "https://wa.me/919999999999";
  const whatsappMessage = `Hello Vastra Vibe,

I am interested in:

Product Name: ${name}

Please share price and availability.`;

  const waEnquiryUrl = `${whatsappBaseUrl}?text=${encodeURIComponent(whatsappMessage)}`;

  // Fetch recommended products from the same collection
  const rawRecommendations = await getProductsByCollection(collectionSlug);
  const recommendations = rawRecommendations
    .filter((p) => p._id !== product._id)
    .slice(0, 3);

  // Helper for catalog backlink
  const backLink = name.toLowerCase().includes("saree") ? "/sarees" : "/suits";
  const backLabel = name.toLowerCase().includes("saree") ? "Sarees" : "Suits";

  return (
    <div className="bg-brand-bg text-brand-ivory min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Back link */}
        <div className="mb-8">
          <Link
            href={backLink}
            className="text-[10px] uppercase tracking-[0.2em] text-brand-muted hover:text-brand-gold transition-colors"
          >
            ← Back to {backLabel}
          </Link>
        </div>

        {/* Product Details Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-24">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-7">
            <ImageGallery images={images} productName={name} />
          </div>

          {/* Right: Product Information */}
          <div className="lg:col-span-5 flex flex-col justify-start space-y-6">
            <div>
              {/* Collection Name */}
              <span className="text-[10px] tracking-[0.3em] text-brand-gold uppercase font-semibold block mb-2">
                {collectionName}
              </span>
              
              {/* Product Name */}
              <h1 className="font-heading text-3xl md:text-4xl tracking-wide font-light text-brand-ivory mb-3 leading-tight">
                {name}
              </h1>

              {/* Price */}
              <div className="text-xl tracking-wider font-body font-light text-brand-ivory/90 mb-4">
                {formatPrice(price)}
              </div>

              {/* Availability Badge */}
              <div>
                {available ? (
                  <span className="inline-flex items-center gap-1.5 text-[8px] uppercase tracking-[0.2em] text-[#25D366] font-semibold border border-[#25D366]/30 px-2.5 py-0.5 bg-[#25D366]/5">
                    <span className="w-1 h-1 rounded-full bg-[#25D366]" /> Available in Atelier
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[8px] uppercase tracking-[0.2em] text-brand-maroon font-semibold border border-brand-maroon/30 px-2.5 py-0.5 bg-brand-maroon/5">
                    <span className="w-1 h-1 rounded-full bg-brand-maroon" /> Out of Stock
                  </span>
                )}
              </div>
            </div>

            {/* Divider */}
            <div className="h-[1px] w-full bg-brand-gold/10" />

            {/* Description */}
            <div className="space-y-2.5">
              <span className="text-[9px] uppercase tracking-[0.2em] text-brand-gold block font-semibold">
                Garment Story
              </span>
              <p className="text-xs text-brand-muted leading-relaxed font-light">
                {description}
              </p>
            </div>

            {/* Fabric & Crafts Details */}
            {fabricDetails && (
              <div className="space-y-2.5">
                <span className="text-[9px] uppercase tracking-[0.2em] text-brand-gold block font-semibold">
                  Fabric & Craftsmanship
                </span>
                <p className="text-xs text-brand-muted leading-relaxed font-light pl-3 border-l border-brand-gold/20">
                  {fabricDetails}
                </p>
              </div>
            )}

            {/* Atelier Concierge Enquire Button */}
            <div className="pt-6 space-y-4">
              <a
                href={waEnquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-body text-xs uppercase tracking-[0.2em] font-semibold py-4.5 transition-all duration-300 flex items-center justify-center gap-2.5 shadow-xl hover:scale-[1.01]"
              >
                <MessageSquare className="w-4.5 h-4.5" />
                Enquire on WhatsApp
              </a>
              <p className="text-[10px] text-brand-muted italic text-center font-light leading-relaxed">
                Orders are processed exclusively via our personal styling concierge to guarantee individual sizing and customizations.
              </p>
            </div>

            {/* Luxury Policies / Accents */}
            <div className="border-t border-brand-gold/10 pt-6 mt-4 space-y-3">
              <div className="flex items-center gap-3 text-[10px] text-brand-muted tracking-wide font-light">
                <Shield className="w-4 h-4 text-brand-gold shrink-0" />
                <span>Bespoke tailor fittings available for local boutique visitors.</span>
              </div>
              <div className="flex items-center gap-3 text-[10px] text-brand-muted tracking-wide font-light">
                <Ruler className="w-4 h-4 text-brand-gold shrink-0" />
                <span>Fabric drapes & embellishments are custom styled for your height.</span>
              </div>
              <div className="flex items-center gap-3 text-[10px] text-brand-muted tracking-wide font-light">
                <RefreshCw className="w-4 h-4 text-brand-gold shrink-0" />
                <span>Made to order: ships in 4-6 weeks from our Delhi atelier.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recommended Products Section */}
        {recommendations.length > 0 && (
          <div className="border-t border-brand-gold/10 pt-16 mt-16">
            <h2 className="font-heading text-2xl md:text-3xl tracking-wide font-light text-brand-ivory mb-10 text-center uppercase">
              Recommended Pieces
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {recommendations.map((recProduct) => (
                <ProductCard key={recProduct._id} product={recProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
