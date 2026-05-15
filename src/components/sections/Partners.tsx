"use client";
import { motion } from "framer-motion";

const partners = [
  "National Health Mission", "State Govts", "Pharma Partners", "Diagnostic Labs", "CSR Foundations", "Telecom Partners", "Insurance Providers", "Medical Colleges"
];

export default function Partners() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 xl:px-16 bg-charcoal-50/40">
      <div className="max-w-[1440px] mx-auto">
        <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.6,ease:[0.16,1,0.3,1] }} className="text-center mb-12">
          <span className="text-sm font-semibold text-ms-orange tracking-wide uppercase">Partners & Collaborators</span>
          <h2 className="font-cano mt-3 text-2xl sm:text-3xl font-bold text-ms-darkblue tracking-tight">Trusted by institutions across India</h2>
        </motion.div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-6">
          {partners.map((p,i)=> (
            <motion.div key={p} initial={{ opacity:0,scale:0.96 }} whileInView={{ opacity:1,scale:1 }} viewport={{ once:true }} transition={{ duration:0.4,delay:i*0.05,ease:[0.16,1,0.3,1] }} className="bg-white rounded-[1.25rem] p-6 flex items-center justify-center h-20 lg:h-24 shadow-soft border border-charcoal-100/40 hover:shadow-lift hover:-translate-y-0.5 transition-all duration-300">
              <span className="text-sm lg:text-base font-semibold text-charcoal-600">{p}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
