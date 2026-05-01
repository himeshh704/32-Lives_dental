import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFAB from "@/components/ui/WhatsAppFAB";
import CustomCursor from "@/components/ui/CustomCursor";

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
  display: 'swap',
});

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit",
  display: 'swap',
});

export const metadata: Metadata = {
  title: "32 Lives | Elite Dental Care",
  description: "Premium dental treatments and aesthetic dentistry in Jodhpur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body className={`${playfair.variable} ${outfit.variable}`}>
        <CustomCursor />
        <div className="grain-overlay"></div>
        <Navbar />
        <main>{children}</main>
        <WhatsAppFAB />
        <Footer />
      </body>
    </html>
  );
}
