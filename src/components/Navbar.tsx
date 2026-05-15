"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "How It Works", href: "/how-it-works/" },
  { label: "Services", href: "/services/" },
  { label: "Impact", href: "/impact/" },
  { label: "Partners", href: "/partners/" },
  { label: "Stories", href: "/testimonials/" },
  { label: "FAQ", href: "/faq/" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(!isHome);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setScrolled(!isHome);
    const onScroll = () => setScrolled(window.scrollY > 40 || !isHome);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-soft border-b border-charcoal-100/50"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-16">
          <nav className="flex items-center justify-between h-16 sm:h-20">
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <Logo variant={scrolled ? "dark" : "light"} height={36} />
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link key={link.label} href={link.href} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-300 ${scrolled ? "text-charcoal-600 hover:text-ms-darkblue hover:bg-ms-darkblue/10" : "text-white/80 hover:text-white hover:bg-white/10"}`}>
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <Link href="/contact/" className={`text-sm font-medium px-4 py-2 rounded-xl transition-all duration-300 ${scrolled ? "text-charcoal-700 hover:text-ms-darkblue hover:bg-ms-darkblue/10" : "text-white/90 hover:text-white hover:bg-white/10"}`}>Contact</Link>
              <Link href="/contact/" className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${scrolled ? "bg-ms-darkblue text-white hover:bg-ms-darkblue/90 shadow-medium hover:shadow-lift" : "bg-ms-orange text-white hover:bg-ms-orange/90 shadow-soft"}`}>Book Consultation</Link>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className={`lg:hidden p-2 rounded-lg transition-colors ${scrolled ? "text-charcoal-800 hover:bg-charcoal-100" : "text-white hover:bg-white/10"}`}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-charcoal-950/60 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)} role="dialog" aria-modal="true" aria-label="Navigation menu">
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} id="mobile-menu" className="absolute right-0 top-0 bottom-0 w-[85vw] max-w-sm bg-white shadow-lift" onClick={(e) => e.stopPropagation()}>
              <div className="flex flex-col h-full p-6">
                <div className="flex items-center justify-between mb-8">
                  <Logo variant="dark" height={32} />
                  <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-2 rounded-lg text-charcoal-500 hover:bg-charcoal-100"><X className="w-5 h-5" /></button>
                </div>
                <div className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <Link key={link.label} href={link.href} onClick={() => setMobileOpen(false)} className="px-3 py-3 rounded-xl text-base text-charcoal-700 hover:text-ms-darkblue hover:bg-ms-darkblue/10 transition-colors">{link.label}</Link>
                  ))}
                </div>
                <div className="mt-auto pt-6">
                  <Link href="/contact/" onClick={() => setMobileOpen(false)} className="btn-primary w-full text-center">Book Consultation</Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
