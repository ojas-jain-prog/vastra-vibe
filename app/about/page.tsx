import Image from "next/image";
import Link from "next/link";
import { MessageSquare } from "lucide-react";

export const metadata = {
  title: "The Atelier Story | Vastra Vibe",
  description: "Learn about the heritage, craftsmanship, and bespoke design philosophy of Vastra Vibe.",
};

export default function AboutPage() {
  const conciergeUrl = "https://wa.me/919999999999?text=Hello%20Vastra%20Vibe%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20bespoke%20designs%20and%20craftsmanship.";

  return (
    <div className="bg-brand-bg text-brand-ivory min-h-screen py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] tracking-[0.35em] text-brand-gold uppercase font-semibold">
            Bespoke Philosophy
          </span>
          <h1 className="font-heading text-4xl md:text-6xl tracking-[0.2em] font-light mt-2 text-brand-ivory uppercase">
            THE ATELIER STORY
          </h1>
          <div className="h-[1px] w-20 bg-brand-gold/30 mx-auto mt-4" />
        </div>

        {/* Section 1: The Aura Ethos (Text & Image Split) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center mb-28">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[9px] tracking-[0.3em] text-brand-gold uppercase font-semibold">
              01 / Brand Story & Positioning
            </span>
            <h2 className="font-heading text-3xl tracking-wide text-brand-ivory font-light uppercase">
              Wear Your Aura
            </h2>
            <p className="text-xs text-brand-muted leading-relaxed font-light">
              Vastra Vibe was founded on a singular premise: a garment is not merely something you wear; it is an extension of your energy, your spirit, and your presence. It is your aura.
            </p>
            <p className="text-xs text-brand-muted leading-relaxed font-light">
              Unlike generic online stores and hyper-commercial marketplaces, we operate as a boutique designer couture house. We prioritize quality over scale, artistry over speed, and personal connections over automated transactions. Each item is developed as an heirloom, crafted to be passed down through generations.
            </p>
          </div>
          <div className="lg:col-span-6 relative aspect-[4/5] border border-brand-gold/20 overflow-hidden">
            <Image
              src="/images/hero-home.jpg"
              alt="Atelier drape showcase"
              fill
              className="object-cover object-top brightness-90"
            />
          </div>
        </div>

        {/* Section 2: Craftsmanship & Handlooms (Image & Text Reverse Split) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center mb-28">
          <div className="lg:col-span-6 lg:order-2 space-y-6">
            <span className="text-[9px] tracking-[0.3em] text-brand-gold uppercase font-semibold">
              02 / Artistic Integrity
            </span>
            <h2 className="font-heading text-3xl tracking-wide text-brand-ivory font-light uppercase">
              CRAFT & WEAVING INTEGRITY
            </h2>
            <p className="text-xs text-brand-muted leading-relaxed font-light">
              We collaborate with native artisans across India's most celebrated textile clusters. Our Banarasi silks are hand-loomed in Varanasi, our raw silks are selected from Karnataka, and our delicate georgettes are hand-dyed by master craftsmen.
            </p>
            <p className="text-xs text-brand-muted leading-relaxed font-light">
              We preserve centuries-old techniques like Tilla embroidery, Gota Patti work, and fine zari hand-weaving. By employing traditional karigars, we ensure that every thread of your suit or saree carries the soul of true Indian heritage.
            </p>
          </div>
          <div className="lg:col-span-6 lg:order-1 relative aspect-[4/5] border border-brand-gold/20 overflow-hidden">
            <Image
              src="/images/sarees-cover.jpg"
              alt="Traditional looms and textile weaving"
              fill
              className="object-cover object-center brightness-90"
            />
          </div>
        </div>

        {/* Section 3: The Mission & Bespoke Service */}
        <div className="border border-brand-gold/15 bg-zinc-950/20 p-8 md:p-16 text-center max-w-4xl mx-auto space-y-8">
          <span className="text-[9px] tracking-[0.3em] text-brand-gold uppercase font-semibold">
            03 / Our Mission
          </span>
          <h2 className="font-heading text-3xl md:text-4xl tracking-wide font-light uppercase text-brand-ivory">
            PRESERVING HERITAGE IN A MODERN WORLD
          </h2>
          <p className="text-xs text-brand-muted leading-relaxed max-w-2xl mx-auto font-light">
            Our mission is to create ethnic wear that honors classical patterns while refining them for the modern Indian woman. We design silhouettes that feel light, move gracefully, and fit perfectly, ensuring you radiate elegance at every wedding, festival, and celebration.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/collections"
              className="bg-brand-gold hover:bg-brand-gold-dark text-brand-bg px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300"
            >
              View Collections
            </Link>
            <a
              href={conciergeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-brand-gold/50 hover:border-brand-gold text-brand-gold hover:bg-brand-gold/10 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              Bespoke Consultation
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
