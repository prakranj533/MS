"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageHeader from "@/components/PageHeader";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "What is M-Swasth?", a: "M-Swasth is India's integrated digital healthcare platform that connects patients in rural and semi-urban areas with experienced doctors through video consultations at phygital e-clinics." },
  { q: "How does a virtual OPD consultation work?", a: "You visit an M-Swasth e-clinic near you. A trained nurse records your vitals and helps you connect via secure video call with a specialist doctor. You receive a digital prescription and follow-up plan." },
  { q: "Which languages are supported?", a: "Our platform supports consultations in 17 Indian languages including Hindi, Tamil, Telugu, Marathi, Bengali, Kannada, Malayalam, Gujarati, Odia, Punjabi, Assamese, and Urdu." },
  { q: "How much does a consultation cost?", a: "Consultations are designed to be highly affordable, often a fraction of urban private clinic costs. Many partner e-clinics also offer subsidized or free camps for underserved communities." },
  { q: "Are the doctors qualified?", a: "Yes. M-Swasth's network includes 300+ full-time doctors with verified medical qualifications across 22+ specialties, all following NABH-aligned clinical protocols." },
  { q: "Where are the e-clinics located?", a: "We operate 5000+ e-clinics and partner centres across 25+ Indian states, from rural villages to semi-urban towns." },
  { q: "Is my health data secure?", a: "Absolutely. M-Swasth is ISO 27001 certified. All patient data is encrypted and stored in compliance with Indian healthcare data protection regulations." },
  { q: "Can I get medicines after the consultation?", a: "Yes. Prescribed medicines can be dispensed at the e-clinic or from partner pharmacies nearby." },
  { q: "What if I need follow-up care?", a: "Our system automatically schedules follow-up reminders. You can revisit the same e-clinic or connect again via the platform." },
  { q: "How can I partner with M-Swasth?", a: "We collaborate with governments, CSR foundations, pharma companies, diagnostic labs, and NGOs. Reach out through our Contact page to explore partnership opportunities." },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <main className="flex-1">
      <PageHeader title="Frequently Asked Questions" subtitle="Everything you need to know about accessing care and partnering with M-Swasth." />
      <section className="section-py px-4 sm:px-6 lg:px-8 xl:px-16 bg-ivory">
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map(({ q,a },i)=> (
            <div key={i} className="card-elevated overflow-hidden">
              <button onClick={()=>setOpen(open===i?null:i)} className="w-full flex items-center justify-between p-6 text-left">
                <span className="font-semibold text-charcoal-900 pr-4">{q}</span>
                {open===i? <Minus className="w-5 h-5 text-brand-600 shrink-0"/> : <Plus className="w-5 h-5 text-charcoal-400 shrink-0"/>}
              </button>
              <AnimatePresence>
                {open===i && (
                  <motion.div initial={{ height:0,opacity:0 }} animate={{ height:"auto",opacity:1 }} exit={{ height:0,opacity:0 }} transition={{ duration:0.3,ease:[0.16,1,0.3,1] }}>
                    <p className="px-6 pb-6 text-charcoal-600 leading-relaxed">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
