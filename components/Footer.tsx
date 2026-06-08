"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-brand-bg border-t-[3px] border-double border-brand-gold/40 mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="flex flex-col space-y-6">
            <Link href="/" className="flex flex-col group">
              <span className="font-heading text-xl md:text-2xl tracking-[0.2em] font-light text-brand-ivory group-hover:text-brand-gold transition-colors">
                VASTRA VIBE
              </span>
              <span className="text-[8px] tracking-[0.4em] text-brand-gold uppercase mt-1">
                Wear Your Aura
              </span>
            </Link>
            <p className="text-xs text-brand-muted leading-relaxed font-light">
              Crafting timeless heritage and modern grace. Curated sarees, suits, and festive ensembles made with meticulous attention to detail and traditional artistry.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com/vastravibe"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-brand-gold/20 flex items-center justify-center text-brand-ivory hover:text-brand-gold hover:border-brand-gold transition-all duration-300"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Catalog Links */}
          <div className="flex flex-col space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium">
              Explore Collections
            </span>
            <div className="flex flex-col space-y-2.5">
              <Link href="/collections" className="text-xs text-brand-ivory/80 hover:text-brand-gold transition-colors font-light">
                All Collections
              </Link>
              <Link href="/sarees" className="text-xs text-brand-ivory/80 hover:text-brand-gold transition-colors font-light">
                Designer Sarees
              </Link>
              <Link href="/suits" className="text-xs text-brand-ivory/80 hover:text-brand-gold transition-colors font-light">
                Luxury Suits & Anarkalis
              </Link>
              <Link href="/new-arrivals" className="text-xs text-brand-ivory/80 hover:text-brand-gold transition-colors font-light">
                Atelier New Arrivals
              </Link>
            </div>
          </div>

          {/* Boutique Contact & Store */}
          <div className="flex flex-col space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium">
              The Salon Concierge
            </span>
            <div className="flex flex-col space-y-3">
              <div className="flex items-start gap-2.5 text-xs text-brand-ivory/80 font-light">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <span>
                  The Atelier Salon, DLF Emporio,<br />
                  Chanakyapuri, New Delhi - 110021
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-brand-ivory/80 font-light">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <span>+91 99999 99999</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-brand-ivory/80 font-light">
                <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                <span>concierge@vastravibe.com</span>
              </div>
            </div>
          </div>

          {/* Newsletter / Join Club */}
          <div className="flex flex-col space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium">
              Subscribe to the Aura Club
            </span>
            <p className="text-xs text-brand-muted leading-relaxed font-light">
              Receive updates on seasonal edits, bespoke fittings, and private viewings at our Delhi salon.
            </p>
            <form className="flex flex-col space-y-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="YOUR EMAIL"
                className="w-full bg-brand-bg/50 border border-brand-gold/20 hover:border-brand-gold/40 focus:border-brand-gold focus:outline-none px-4 py-2.5 text-[10px] tracking-[0.2em] uppercase text-brand-ivory transition-colors placeholder:text-brand-muted/70 font-light"
              />
              <button
                type="submit"
                className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-bg font-body text-[10px] uppercase tracking-[0.25em] py-2.5 transition-all duration-300 font-semibold"
              >
                Submit Application
              </button>
            </form>
          </div>
        </div>

        {/* Lower copyright */}
        <div className="border-t border-brand-gold/10 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] tracking-[0.15em] text-brand-muted font-light text-center sm:text-left">
            © {new Date().getFullYear()} VASTRA VIBE ATELIER. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-6 text-[10px] tracking-[0.15em] text-brand-muted font-light">
            <Link href="/about" className="hover:text-brand-gold transition-colors">
              CRAFT & WEAVE
            </Link>
            <Link href="/contact" className="hover:text-brand-gold transition-colors">
              PRIVATE VIEWINGS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
