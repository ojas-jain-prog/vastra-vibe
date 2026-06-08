"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const waUrl = "https://wa.me/919999999999?text=Hello%20Vastra%20Vibe%2C%20I%20would%20like%20to%20enquire%20about%20your%20latest%20collections%20and%20styling%20services.";

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[49] animate-fade-in-up">
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 group"
        aria-label="Contact styling concierge on WhatsApp"
      >
        {/* Glowing concentric gold pulse border for luxury touch */}
        <span className="absolute inset-0 rounded-full border border-brand-gold animate-ping opacity-75 scale-125" style={{ animationDuration: '3s' }} />
        <span className="absolute inset-0 rounded-full border border-brand-gold/40 animate-ping opacity-50 scale-150" style={{ animationDuration: '4s' }} />

        <MessageCircle className="w-7 h-7 fill-white text-[#25D366] group-hover:rotate-12 transition-transform duration-300" />
        
        {/* Floating tooltip */}
        <span className="absolute right-16 bg-brand-bg border border-brand-gold/30 text-brand-gold text-[9px] uppercase tracking-[0.2em] px-3 py-1.5 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-xl pointer-events-none rounded-sm">
          Styling Concierge Active
        </span>
      </a>
    </div>
  );
}
