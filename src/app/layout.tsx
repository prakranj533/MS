import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "M-Swasth — India's Integrated Digital Healthcare Platform",
  description:
    "M-Swasth pioneers virtual OPD care across 25+ Indian states. 1 Cr+ doctor consultations, 22+ medical specialties, 300+ full-time doctors, 17 Indian languages. Accessible, affordable, reliable healthcare for Bharat.",
  keywords: [
    "telemedicine India",
    "virtual OPD",
    "digital healthcare",
    "rural healthcare",
    "e-clinic",
    "video consultation",
    "M-Swasth",
  ],
  openGraph: {
    title: "M-Swasth — India's Integrated Digital Healthcare Platform",
    description:
      "1 Cr+ consultations. 22+ specialties. 300+ doctors. 17 languages. Healthcare for every Indian.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
