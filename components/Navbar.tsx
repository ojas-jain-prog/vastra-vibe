"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when page changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Collections", href: "/collections" },
    { name: "Sarees", href: "/sarees" },
    { name: "Suits", href: "/suits" },
    { name: "New Arrivals", href: "/new-arrivals" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || isOpen
          ? "gold-glass py-4 shadow-lg shadow-black/40"
          : "bg-transparent py-6 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex flex-col items-center group">
          <span className="font-heading text-2xl md:text-3xl tracking-[0.2em] font-light text-brand-ivory group-hover:text-brand-gold transition-colors duration-300">
            VASTRA VIBE
          </span>
          <span className="text-[8px] md:text-[9px] tracking-[0.4em] text-brand-gold uppercase mt-1">
            Wear Your Aura
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs uppercase tracking-[0.2em] font-body transition-colors duration-300 relative ${
                isActive(link.href)
                  ? "text-brand-gold"
                  : "text-brand-ivory/80 hover:text-brand-gold"
              }`}
            >
              {link.name}
              {isActive(link.href) && (
                <span className="absolute left-0 bottom-[-4px] w-full h-[1px] bg-brand-gold" />
              )}
            </Link>
          ))}
        </div>

        {/* CTA: WhatsApp Concierge Link */}
        <div className="hidden lg:block">
          <a
            href="https://wa.me/919999999999?text=Hello%20Vastra%20Vibe%2C%20I%20would%20like%20to%20book%20a%20private%20styling%20consultation."
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 border border-brand-gold/40 hover:border-brand-gold px-5 py-2 text-[10px] uppercase tracking-[0.2em] text-brand-gold transition-all duration-300 bg-transparent hover:bg-brand-gold/10"
          >
            Atelier Consultation
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-brand-ivory hover:text-brand-gold transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-[77px] left-0 right-0 h-[calc(100vh-77px)] bg-brand-bg/95 backdrop-blur-md border-t border-brand-gold/15 flex flex-col justify-between p-8 animate-fade-in-up">
          <div className="flex flex-col space-y-6 pt-4">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-lg uppercase tracking-[0.25em] font-heading transition-colors block ${
                  isActive(link.href) ? "text-brand-gold" : "text-brand-ivory/70 hover:text-brand-gold"
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="border-t border-brand-gold/10 pt-6 pb-12 flex flex-col space-y-4">
            <span className="text-[10px] uppercase tracking-[0.2em] text-brand-gold">
              WhatsApp Concierge
            </span>
            <a
              href="https://wa.me/919999999999?text=Hello%20Vastra%20Vibe%2C%20I%20would%20like%20to%20book%20a%20private%20styling%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-brand-ivory hover:text-brand-gold transition-colors font-body"
            >
              +91 99999 99999
            </a>
            <p className="text-xs text-brand-muted font-light leading-relaxed">
              Experience the customized luxury of personal couture. Chat with our styling advisors online.
            </p>
          </div>
        </div>
      )}
    </nav>
  );
}
