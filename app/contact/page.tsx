import { Mail, Phone, MapPin, Clock, MessageSquare } from "lucide-react";
import ContactForm from "../../components/ContactForm";

export const metadata = {
  title: "Salon Bookings & Contacts | Vastra Vibe",
  description: "Book a private styling consultation at our Delhi Couture Salon, or reach out to us via WhatsApp, phone, and email.",
};

export default function ContactPage() {
  const waConsultationUrl = "https://wa.me/919999999999?text=Hello%20Vastra%20Vibe%2C%20I%20would%20like%20to%20schedule%20a%20private%20fitting%20appointment%20at%20your%20 Delhi%20salon.";

  return (
    <div className="bg-brand-bg text-brand-ivory min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] tracking-[0.35em] text-brand-gold uppercase font-semibold">
            Bespoke Services
          </span>
          <h1 className="font-heading text-4xl md:text-6xl tracking-[0.2em] font-light mt-2 text-brand-ivory uppercase">
            Book a Viewing
          </h1>
          <div className="h-[1px] w-20 bg-brand-gold/30 mx-auto mt-4 mb-6" />
          <p className="text-xs text-brand-muted font-light leading-relaxed">
            Experience our craftsmanship firsthand. Schedule a private viewing at our Chanakyapuri Couture Salon, or consult our advisors online for bespoke tailoring.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Column 1: Store & Concierge Info */}
          <div className="lg:col-span-5 space-y-10">
            {/* Address */}
            <div className="space-y-4">
              <h2 className="font-heading text-lg text-brand-gold uppercase tracking-[0.2em] font-medium flex items-center gap-3">
                <MapPin className="w-5 h-5" />
                The Atelier Salon
              </h2>
              <p className="text-xs text-brand-muted leading-relaxed font-light pl-8">
                DLF Emporio, First Floor Salon,<br />
                Nelson Mandela Marg, Vasant Kunj,<br />
                Chanakyapuri, New Delhi - 110070
              </p>
            </div>

            {/* Hours */}
            <div className="space-y-4">
              <h2 className="font-heading text-lg text-brand-gold uppercase tracking-[0.2em] font-medium flex items-center gap-3">
                <Clock className="w-5 h-5" />
                Salon Hours
              </h2>
              <div className="text-xs text-brand-muted leading-relaxed font-light pl-8 space-y-1">
                <p>Monday – Saturday: 11:00 AM – 8:00 PM</p>
                <p>Sunday: By Prior Appointment Only</p>
              </div>
            </div>

            {/* Direct Channels */}
            <div className="space-y-4 border-t border-brand-gold/10 pt-8">
              <h2 className="font-heading text-lg text-brand-gold uppercase tracking-[0.2em] font-medium flex items-center gap-3">
                Direct Inquiry Channels
              </h2>
              <div className="pl-8 space-y-4">
                <a
                  href="tel:+919999999999"
                  className="flex items-center gap-3 text-xs text-brand-ivory/80 hover:text-brand-gold transition-colors font-light"
                >
                  <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                  +91 99999 99999 (Calling & Styling Support)
                </a>
                <a
                  href="mailto:concierge@vastravibe.com"
                  className="flex items-center gap-3 text-xs text-brand-ivory/80 hover:text-brand-gold transition-colors font-light"
                >
                  <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                  concierge@vastravibe.com
                </a>
                <a
                  href="https://instagram.com/vastravibe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-xs text-brand-ivory/80 hover:text-brand-gold transition-colors font-light"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 text-brand-gold shrink-0"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  @vastravibe (Direct Messages & Lookbooks)
                </a>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="pl-8 pt-4">
              <a
                href={waConsultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-brand-gold hover:bg-brand-gold-dark text-brand-bg font-body text-[10px] uppercase tracking-[0.25em] font-semibold px-6 py-4.5 transition-all duration-300"
              >
                <MessageSquare className="w-4 h-4" />
                Schedule Appointment via WhatsApp
              </a>
            </div>
          </div>

          {/* Column 2: Booking form */}
          <div className="lg:col-span-7 gold-card-glass p-8 md:p-12 space-y-8">
            <div>
              <span className="text-[9px] tracking-[0.3em] text-brand-gold uppercase font-semibold">
                Online Inquiry Portal
              </span>
              <h2 className="font-heading text-2xl tracking-[0.15em] text-brand-ivory font-light uppercase mt-2">
                Bespoke Fitting Application
              </h2>
              <div className="h-[1px] w-12 bg-brand-gold/30 mt-3" />
            </div>

            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
