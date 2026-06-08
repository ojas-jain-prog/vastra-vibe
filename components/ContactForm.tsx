"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission to atelier server
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 text-center space-y-4 animate-fade-in-up">
        <div className="w-12 h-12 rounded-full border border-brand-gold flex items-center justify-center text-brand-gold mb-2">
          <Sparkles className="w-5 h-5 animate-pulse" />
        </div>
        <h3 className="font-heading text-2xl tracking-wide text-brand-gold uppercase">
          Application Received
        </h3>
        <p className="text-xs text-brand-muted max-w-sm leading-relaxed font-light">
          Your private fitting application has been registered with our Chanakyapuri Couture Salon. A dedicated styling consultant will contact you within 24 hours.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-[10px] uppercase tracking-[0.2em] text-brand-gold border-b border-brand-gold/30 hover:border-brand-gold pt-4 transition-all"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="text-[9px] uppercase tracking-[0.2em] text-brand-gold block font-medium">
            FULL NAME
          </label>
          <input
            type="text"
            id="name"
            required
            placeholder="Enter your name"
            className="w-full bg-brand-bg/60 border border-brand-gold/20 hover:border-brand-gold/40 focus:border-brand-gold focus:outline-none px-4 py-3 text-xs uppercase text-brand-ivory tracking-wider placeholder:text-brand-muted/50 transition-colors font-light"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="phone" className="text-[9px] uppercase tracking-[0.2em] text-brand-gold block font-medium">
            CONTACT NUMBER
          </label>
          <input
            type="tel"
            id="phone"
            required
            placeholder="+91 99999 99999"
            className="w-full bg-brand-bg/60 border border-brand-gold/20 hover:border-brand-gold/40 focus:border-brand-gold focus:outline-none px-4 py-3 text-xs uppercase text-brand-ivory tracking-wider placeholder:text-brand-muted/50 transition-colors font-light"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="text-[9px] uppercase tracking-[0.2em] text-brand-gold block font-medium">
          EMAIL ADDRESS
        </label>
        <input
          type="email"
          id="email"
          required
          placeholder="name@email.com"
          className="w-full bg-brand-bg/60 border border-brand-gold/20 hover:border-brand-gold/40 focus:border-brand-gold focus:outline-none px-4 py-3 text-xs uppercase text-brand-ivory tracking-wider placeholder:text-brand-muted/50 transition-colors font-light"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="date" className="text-[9px] uppercase tracking-[0.2em] text-brand-gold block font-medium">
            PREFERRED DATE
          </label>
          <input
            type="date"
            id="date"
            className="w-full bg-brand-bg/60 border border-brand-gold/20 hover:border-brand-gold/40 focus:border-brand-gold focus:outline-none px-4 py-3 text-xs text-brand-ivory placeholder:text-brand-muted/50 transition-colors font-light"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="interest" className="text-[9px] uppercase tracking-[0.2em] text-brand-gold block font-medium">
            INTERESTED IN
          </label>
          <select
            id="interest"
            className="w-full bg-brand-bg/60 border border-brand-gold/20 hover:border-brand-gold/40 focus:border-brand-gold focus:outline-none px-4 py-3.5 text-xs uppercase text-brand-ivory tracking-wider transition-colors font-light"
          >
            <option value="sarees">Designer Sarees</option>
            <option value="suits">Luxury Suit Sets</option>
            <option value="bridal">Wedding Couture</option>
            <option value="custom">Bespoke Design Fitting</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="notes" className="text-[9px] uppercase tracking-[0.2em] text-brand-gold block font-medium">
          STYLING NOTES / MEASUREMENTS
        </label>
        <textarea
          id="notes"
          rows={4}
          placeholder="Share details about the occasion, sizing preferences, or fabric requests."
          className="w-full bg-brand-bg/60 border border-brand-gold/20 hover:border-brand-gold/40 focus:border-brand-gold focus:outline-none px-4 py-3 text-xs text-brand-ivory placeholder:text-brand-muted/50 transition-colors font-light"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-brand-gold hover:bg-brand-gold-dark disabled:bg-brand-gold/50 text-brand-bg font-body text-xs font-semibold uppercase tracking-[0.25em] py-4 transition-all duration-300 shadow-xl"
      >
        {loading ? "Registering..." : "Send Request"}
      </button>
    </form>
  );
}
