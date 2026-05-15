"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 xl:px-16 gradient-mesh bg-ivory">
      <div className="max-w-[1440px] mx-auto">
        <motion.div initial={{ opacity:0,y:24 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.7,ease:[0.16,1,0.3,1] }} className="relative overflow-hidden rounded-[2.5rem] bg-ms-darkblue p-10 sm:p-16 lg:p-20 text-center">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4"/>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-warm-500/10 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/4"/>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="font-cano text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight mb-6">Ready to experience better healthcare?</h2>
            <p className="text-ms-lightblue/80 text-lg mb-10">Book a consultation at your nearest M-Swasth e-clinic or partner with us to bring digital health to your community.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact/" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-ms-orange text-white font-semibold rounded-2xl hover:bg-ms-orange/90 transition-all duration-300 shadow-lift">Book Consultation <ArrowRight className="w-4 h-4"/></Link>
              <Link href="/partners/" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-medium rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300">Partner With Us</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
