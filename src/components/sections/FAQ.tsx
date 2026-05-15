"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowRight } from "lucide-react";
import Link from "next/link";

const faqs = [
  { q: "What is M-Swasth?", a: "M-Swasth is India's integrated digital healthcare platform that connects patients in rural and semi-urban areas with experienced doctors through video consultations at phygital e-clinics." },
  { q: "How does a virtual OPD consultation work?", a: "You visit an M-Swasth e-clinic near you. A trained nurse records your vitals and helps you connect via secure video call with a specialist doctor. You receive a digital prescription and follow-up plan." },
  { q: "Which languages are supported?", a: "Our platform supports consultations in 17 Indian languages including Hindi, Tamil, Telugu, Marathi, Bengali, Kannada, Malayalam, Gujarati, Odia, Punjabi, Assamese, and Urdu." },
  { q: "How much does a consultation cost?", a: "Consultations are designed to be highly affordable, often a fraction of urban private clinic costs. Many partner e-clinics also offer subsidized or free camps for underserved communities." },
  { q: "Are the doctors qualified?", a: "Yes. M-Swasth's network includes 300+ full-time doctors with verified medical qualifications across 22+ specialties, all following NABH-aligned clinical protocols." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section-py px-4 sm:px-6 lg:px-8 xl:px-16 bg-ivory">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.6,ease:[0.16,1,0.3,1] }} className="lg:col-span-4">
            <span className="text-sm font-semibold text-ms-orange tracking-wide uppercase">FAQ</span>
            <h2 className="font-cano mt-3 text-3xl sm:text-4xl font-bold text-ms-darkblue leading-tight tracking-tight">Common questions</h2>
            <p className="mt-4 text-charcoal-600">Everything you need to know about accessing care with M-Swasth.</p>
            <Link href="/faq/" className="btn-secondary mt-8">View All FAQs <ArrowRight className="w-4 h-4"/></Link>
          </motion.div>
          <div className="lg:col-span-8 space-y-4">
            {faqs.map(({ q,a },i)=> (
              <motion.div key={i} initial={{ opacity:0,y:12 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.4,delay:i*0.05,ease:[0.16,1,0.3,1] }} className="bg-white rounded-[1.25rem] shadow-soft border border-charcoal-100/40 overflow-hidden">
                <button onClick={()=>setOpen(open===i?null:i)} className="w-full flex items-center justify-between p-6 text-left">
                  <span className="font-semibold text-charcoal-900 pr-4">{q}</span>
                  {open===i? <Minus className="w-5 h-5 text-ms-darkblue shrink-0"/> : <Plus className="w-5 h-5 text-charcoal-400 shrink-0"/>}
                </button>
                <AnimatePresence>
                  {open===i && (
                    <motion.div initial={{ height:0,opacity:0 }} animate={{ height:"auto",opacity:1 }} exit={{ height:0,opacity:0 }} transition={{ duration:0.3,ease:[0.16,1,0.3,1] }}>
                      <p className="px-6 pb-6 text-charcoal-600 leading-relaxed">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
