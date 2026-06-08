import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageSquare, ShieldCheck, Sparkles, Wand2 } from "lucide-react";
import { getFeaturedProducts, getNewArrivals } from "../sanity/lib/client";
import ProductCard from "../components/ProductCard";
import { mockTestimonials } from "../lib/mockData";

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts();
  const newArrivals = await getNewArrivals();

  const waConsultationUrl = "https://wa.me/919999999999?text=Hello%20Vastra%20Vibe%2C%20I%20am%20interested%20in%20booking%20a%20personal%20styling%20consultation%20with%20your%20designers.";

  return (
    <div className="bg-brand-bg text-brand-ivory overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative h-[calc(100vh-80px)] min-h-[600px] w-full flex items-center justify-center">
        {/* Full-screen Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-home.jpg"
            alt="Vastra Vibe Luxury Couture Hero"
            fill
            priority
            className="object-cover object-top brightness-[0.45]"
          />
          {/* Subtle gold dust overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/20 to-black/30" />
        </div>

        {/* Text Overlay Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
          <div className="animate-fade-in-up flex flex-col items-center">
            <span className="text-[10px] md:text-xs tracking-[0.4em] text-brand-gold uppercase mb-4 font-semibold">
              Heritage Woven in Elegance
            </span>
            <h1 className="font-heading text-5xl md:text-8xl tracking-[0.25em] font-extralight text-brand-ivory mb-2">
              VASTRA VIBE
            </h1>
            <p className="font-heading text-lg md:text-2xl italic tracking-[0.2em] text-brand-gold/90 mb-8">
              Wear Your Aura
            </p>

            <div className="h-[1px] w-24 bg-brand-gold/30 mb-8" />

            <h2 className="font-heading text-2xl md:text-4xl tracking-[0.1em] font-light text-brand-ivory mb-4">
              Timeless Heritage. Modern Grace.
            </h2>
            <p className="font-body text-sm md:text-base text-brand-muted max-w-2xl leading-relaxed mb-10 font-light">
              Curated sarees, suits and festive ensembles crafted for women who appreciate elegance and tradition. Every weave is an heirloom of couture craftsmanship.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-5 items-center justify-center w-full">
              <Link
                href="/collections"
                className="w-full sm:w-auto bg-brand-gold hover:bg-brand-gold-dark text-brand-bg px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 shadow-lg"
              >
                Explore Collections
              </Link>
              <a
                href={waConsultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto border border-brand-gold/50 hover:border-brand-gold text-brand-gold hover:bg-brand-gold/10 px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp Consultation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED COLLECTIONS */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-brand-gold/10">
        <div className="text-center mb-16">
          <span className="text-[9px] tracking-[0.3em] text-brand-gold uppercase font-semibold">
            Bespoke Edits
          </span>
          <h2 className="font-heading text-3xl md:text-5xl tracking-[0.15em] font-light mt-2 text-brand-ivory">
            FEATURED COLLECTIONS
          </h2>
          <div className="h-[1px] w-16 bg-brand-gold/30 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Collection 1: Sarees */}
          <Link
            href="/sarees"
            className="group relative aspect-[4/5] overflow-hidden border border-brand-gold/20 flex items-end p-8 md:p-12"
          >
            <Image
              src="/images/sarees-cover.jpg"
              alt="Designer Saree Collection"
              fill
              className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105 brightness-[0.7]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/90 via-brand-bg/25 to-transparent z-0" />
            <div className="relative z-10 w-full">
              <span className="text-[9px] tracking-[0.35em] text-brand-gold uppercase block mb-2 font-medium">
                The Heritage Drapes
              </span>
              <h3 className="font-heading text-2xl md:text-3xl tracking-widest text-brand-ivory mb-3">
                SAREES CATALOG
              </h3>
              <p className="text-xs text-brand-muted font-light mb-6 max-w-sm">
                Intricate zari embroidery, fluid georgettes, and heavy Banarasi weaves crafted to frame your elegance.
              </p>
              <span className="text-[10px] tracking-[0.25em] text-brand-gold uppercase font-semibold group-hover:translate-x-2 transition-transform duration-300 inline-block">
                View Catalog →
              </span>
            </div>
          </Link>

          {/* Collection 2: Suits */}
          <Link
            href="/suits"
            className="group relative aspect-[4/5] overflow-hidden border border-brand-gold/20 flex items-end p-8 md:p-12"
          >
            <Image
              src="/images/suits-cover.jpg"
              alt="Designer Suit Collection"
              fill
              className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105 brightness-[0.7]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/90 via-brand-bg/25 to-transparent z-0" />
            <div className="relative z-10 w-full">
              <span className="text-[9px] tracking-[0.35em] text-brand-gold uppercase block mb-2 font-medium">
                Elegant Silhouettes
              </span>
              <h3 className="font-heading text-2xl md:text-3xl tracking-widest text-brand-ivory mb-3">
                SUITS CATALOG
              </h3>
              <p className="text-xs text-brand-muted font-light mb-6 max-w-sm">
                Luxury silk kurta sets, royal Anarkalis, and premium embroidered sets tailored for celebratory grace.
              </p>
              <span className="text-[10px] tracking-[0.25em] text-brand-gold uppercase font-semibold group-hover:translate-x-2 transition-transform duration-300 inline-block">
                View Catalog →
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 3. EDITORIAL SHOWCASE */}
      <section className="py-24 bg-brand-bg/50 border-t border-b border-brand-gold/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Editorial Image */}
            <div className="lg:col-span-7 relative aspect-[4/5] md:aspect-[16/10] lg:aspect-[4/3] border border-brand-gold/25 overflow-hidden">
              <Image
                src="/images/hero-home.jpg"
                alt="Luxury Fashion Craftsmanship Editorial"
                fill
                className="object-cover object-center brightness-90"
              />
            </div>

            {/* Editorial Text */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
              <span className="text-[9px] tracking-[0.35em] text-brand-gold uppercase font-semibold">
                Couture Artistry
              </span>
              <h2 className="font-heading text-3xl md:text-5xl tracking-wide font-light text-brand-ivory leading-tight">
                Craftsmanship is Our Aura
              </h2>
              <div className="h-[1px] w-16 bg-brand-gold/30" />
              <p className="text-xs text-brand-muted leading-relaxed font-light">
                At the heart of Vastra Vibe lies a dedication to preserving the legacy of Indian textiles. We work closely with master weavers across Banaras, Chanderi, and Kanchipuram to create garments that transcend fashion trends.
              </p>
              <p className="text-xs text-brand-muted leading-relaxed font-light">
                Every motif, from the traditional floral paisley to geometric zari weaves, is meticulously hand-placed and embroidered over dozens of hours. The result is a piece of art that carries a presence—an aura—that is uniquely yours.
              </p>
              <div className="pt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-brand-gold font-semibold hover:text-brand-ivory transition-colors group"
                >
                  Discover Our Craft
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. NEW ARRIVALS */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <span className="text-[9px] tracking-[0.3em] text-brand-gold uppercase font-semibold">
              Fresh from the Atelier
            </span>
            <h2 className="font-heading text-3xl md:text-5xl tracking-[0.15em] font-light mt-2 text-brand-ivory">
              NEW ARRIVALS
            </h2>
          </div>
          <Link
            href="/new-arrivals"
            className="text-[10px] uppercase tracking-[0.25em] text-brand-gold font-semibold hover:text-brand-ivory transition-colors flex items-center gap-1.5"
          >
            Explore All New Arrivals →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {newArrivals.slice(0, 3).map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. BRAND STORY BANNER */}
      <section className="relative py-32 bg-black/60 flex items-center justify-center text-center border-t border-brand-gold/10">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/suits-cover.jpg"
            alt="Vastra Vibe Brand Story Backdrop"
            fill
            className="object-cover object-center opacity-15 brightness-[0.25]"
          />
          <div className="absolute inset-0 bg-brand-bg/80" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <span className="text-[10px] tracking-[0.35em] text-brand-gold uppercase font-semibold block mb-4">
            The Atelier Legacy
          </span>
          <h2 className="font-heading text-3xl md:text-5xl tracking-widest font-extralight text-brand-ivory mb-6">
            OUR STORY
          </h2>
          <div className="h-[1px] w-16 bg-brand-gold/30 mx-auto mb-8" />
          <p className="font-heading text-lg md:text-xl italic leading-relaxed text-brand-gold/90 max-w-3xl mx-auto mb-6">
            &ldquo;We do not sell clothing. We craft the tapestry of heritage that frames a woman's presence, highlighting the elegance that lies within.&rdquo;
          </p>
          <p className="text-xs text-brand-muted font-light leading-relaxed max-w-2xl mx-auto mb-8">
            Founded on the ethos of preserving heirloom artistry while embracing modern aesthetics, Vastra Vibe creates boutique-scale collections. Each design is unique, manufactured in limited edits to guarantee individuality.
          </p>
          <Link
            href="/about"
            className="inline-block border border-brand-gold/40 hover:border-brand-gold hover:bg-brand-gold/10 text-brand-gold text-[10px] uppercase tracking-[0.25em] px-8 py-3.5 transition-all duration-300"
          >
            The Atelier Journey
          </Link>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[9px] tracking-[0.3em] text-brand-gold uppercase font-semibold">
            Atelier Society
          </span>
          <h2 className="font-heading text-3xl md:text-5xl tracking-[0.15em] font-light mt-2 text-brand-ivory">
            TESTIMONIALS
          </h2>
          <div className="h-[1px] w-16 bg-brand-gold/30 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mockTestimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="gold-card-glass p-8 flex flex-col justify-between space-y-8"
            >
              <p className="text-xs text-brand-muted italic leading-relaxed font-light">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div>
                <h4 className="font-heading text-sm text-brand-ivory tracking-wide">
                  {testimonial.author}
                </h4>
                <p className="text-[10px] uppercase tracking-[0.25em] text-brand-gold mt-1">
                  {testimonial.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. WHATSAPP CONCIERGE BANNER */}
      <section className="bg-zinc-950/40 border-t border-brand-gold/10 py-24 px-6 md:px-12 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <div className="w-12 h-12 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold mb-6 animate-pulse">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-[10px] tracking-[0.3em] text-brand-gold uppercase font-semibold block mb-2">
            Personal Boutique Experience
          </span>
          <h2 className="font-heading text-3xl md:text-5xl tracking-[0.1em] font-light text-brand-ivory mb-6">
            WHATSAPP CONCIERGE
          </h2>
          <p className="text-xs text-brand-muted max-w-xl leading-relaxed mb-10 font-light">
            Skip traditional add-to-cart checkouts. Connect directly with our concierge styling team. Ask about customizations, sizing, fabric consultations, and process your orders directly via WhatsApp.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-2xl mb-12">
            <div className="flex flex-col items-center p-4 border border-brand-gold/5 bg-brand-bg/40">
              <Wand2 className="w-5 h-5 text-brand-gold mb-2" />
              <span className="text-[9px] uppercase tracking-[0.2em] text-brand-ivory font-medium">Bespoke Fitting</span>
              <span className="text-[8px] text-brand-muted mt-1 uppercase tracking-wide">Custom measurements</span>
            </div>
            <div className="flex flex-col items-center p-4 border border-brand-gold/5 bg-brand-bg/40">
              <ShieldCheck className="w-5 h-5 text-brand-gold mb-2" />
              <span className="text-[9px] uppercase tracking-[0.2em] text-brand-ivory font-medium">Secure Checkout</span>
              <span className="text-[8px] text-brand-muted mt-1 uppercase tracking-wide">Direct salon billing</span>
            </div>
            <div className="flex flex-col items-center p-4 border border-brand-gold/5 bg-brand-bg/40">
              <MessageSquare className="w-5 h-5 text-brand-gold mb-2" />
              <span className="text-[9px] uppercase tracking-[0.2em] text-brand-ivory font-medium">Expert Styling</span>
              <span className="text-[8px] text-brand-muted mt-1 uppercase tracking-wide">Fabric & color consultation</span>
            </div>
          </div>

          <a
            href={waConsultationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-brand-gold hover:bg-brand-gold-dark text-brand-bg font-body text-xs uppercase tracking-[0.2em] font-semibold px-8 py-4.5 transition-all duration-300 shadow-xl"
          >
            Start Styling Inquiry
          </a>
        </div>
      </section>
    </div>
  );
}
