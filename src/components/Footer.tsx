"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import Logo from "./Logo";
import { ArrowUpRight, MapPin, Phone, Mail, Linkedin, Twitter } from "lucide-react";

const footerLinks = {
  Company: [
    { label: "About Us", href: "/about/" },
    { label: "Leadership", href: "/about/" },
    { label: "Careers", href: "/contact/" },
    { label: "Media", href: "/contact/" },
  ],
  Solutions: [
    { label: "Virtual OPD", href: "/services/" },
    { label: "E-Clinic Network", href: "/impact/" },
    { label: "Preventive Care", href: "/services/" },
    { label: "Micro-Insurance", href: "/services/" },
  ],
  Resources: [
    { label: "How It Works", href: "/how-it-works/" },
    { label: "Specialties", href: "/services/" },
    { label: "Testimonials", href: "/testimonials/" },
    { label: "FAQ", href: "/faq/" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-charcoal-950 text-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-16 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5 mb-6">
              <Logo variant="light" height={40} />
            </div>
            <p className="text-charcoal-400 text-sm leading-relaxed max-w-sm mb-6">
              India's integrated digital healthcare platform. Bringing accessible, affordable, reliable care to every corner of Bharat through virtual OPD and phygital e-clinics.
            </p>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ms-darkblue/40 text-ms-lightblue text-xs font-medium border border-ms-darkblue/30">
                <span className="w-1.5 h-1.5 rounded-full bg-ms-orange animate-pulse" />
                1 Cr+ Consultations
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ms-darkblue/40 text-ms-lightblue text-xs font-medium border border-ms-darkblue/30">
                25+ States
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal-500 mb-4">{title}</h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-sm text-charcoal-400 hover:text-white transition-colors inline-flex items-center gap-1 group">
                        {link.label}
                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal-500 mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm text-charcoal-400">
                <MapPin className="w-4 h-4 mt-0.5 text-ms-orange shrink-0" />
                <span>Bengaluru, Karnataka, India</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-charcoal-400">
                <Phone className="w-4 h-4 text-ms-orange shrink-0" />
                <span>1800-XXX-XXXX</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-charcoal-400">
                <Mail className="w-4 h-4 text-ms-orange shrink-0" />
                <span>hello@m-swasth.in</span>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-6">
              <a href="#" className="w-9 h-9 rounded-lg bg-charcoal-900 flex items-center justify-center text-charcoal-400 hover:text-white hover:bg-charcoal-800 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-charcoal-900 flex items-center justify-center text-charcoal-400 hover:text-white hover:bg-charcoal-800 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-charcoal-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-charcoal-500">
            © {new Date().getFullYear()} M-Swasth Healthcare Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-charcoal-500">
            <Link href="#" className="hover:text-charcoal-300 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-charcoal-300 transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-charcoal-300 transition-colors">Compliance</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
