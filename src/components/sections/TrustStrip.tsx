"use client";
import { motion } from "framer-motion";
import { Shield, Award, FileCheck, Globe } from "lucide-react";

const badges = [
  { icon: Shield, label: "ISO 27001 Certified", sub: "Data Security" },
  { icon: Award, label: "NABH Aligned", sub: "Quality Standards" },
  { icon: FileCheck, label: "MoHFW Recognized", sub: "Regulatory Trust" },
  { icon: Globe, label: "25+ States", sub: "National Presence" },
];

export default function TrustStrip() {
  return (
    <section className="relative -mt-8 z-20 px-4 sm:px-6 lg:px-8 xl:px-16">
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-[1.5rem] shadow-lift border border-charcoal-100/60 p-6 sm:p-8"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {badges.map(({ icon: Icon, label, sub }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-ms-lightblue/30 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-ms-darkblue" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-charcoal-900">{label}</p>
                  <p className="text-xs text-charcoal-500">{sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
