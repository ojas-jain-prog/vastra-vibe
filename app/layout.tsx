import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CustomCursor from "../components/CustomCursor";
import WhatsAppButton from "../components/WhatsAppButton";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Vastra Vibe | Wear Your Aura | Luxury Indian Ethnic Wear",
  description: "Exquisite designer sarees, suits, and festive ensembles crafted with timeless heritage and modern grace. Experience the luxury of personal couture.",
  keywords: "Vastra Vibe, luxury sarees, designer ethnic wear, Indian wedding wear, premium suits, couture Banarasi, DLF Emporio Delhi boutique",
  openGraph: {
    title: "Vastra Vibe | Wear Your Aura",
    description: "Experience the custom luxury of personal couture with designer Indian ethnic wear.",
    url: "https://vastravibe.com",
    siteName: "Vastra Vibe",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-bg text-brand-ivory font-body selection:bg-brand-gold/30 selection:text-brand-ivory">
        <CustomCursor />
        <Navbar />
        <main className="flex-grow pt-[80px]">
          {children}
        </main>
        <WhatsAppButton />
        <Footer />
      </body>
    </html>
  );
}
