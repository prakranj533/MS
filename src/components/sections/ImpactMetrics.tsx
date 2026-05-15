"use client";
import { motion } from "framer-motion";
import AnimatedCounter from "@/components/AnimatedCounter";

const metrics = [
  { value: 10000000, suffix: "+", label: "Doctor Consultations", compact: true },
  { value: 25, suffix: "+", label: "States Covered" },
  { value: 300, suffix: "+", label: "Full-time Doctors" },
  { value: 22, suffix: "+", label: "Medical Specialties" },
  { value: 17, suffix: "", label: "Indian Languages" },
  { value: 5000, suffix: "+", label: "E-Clinics & Partners" },
];

export default function ImpactMetrics() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-32 bg-ms-darkblue">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-[120px]"/>
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-warm-500/5 rounded-full blur-[100px]"/>
      </div>
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-16">
        <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true,margin:"-80px" }} transition={{ duration:0.6,ease:[0.16,1,0.3,1] }} className="text-center mb-16">
          <span className="text-sm font-semibold text-ms-orange tracking-wide uppercase">Our Impact</span>
          <h2 className="font-cano mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-tight tracking-tight">Numbers that speak</h2>
          <p className="mt-4 text-ms-lightblue/80 text-lg max-w-2xl mx-auto">Scaling digital healthcare access across India's most underserved regions.</p>
        </motion.div>
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 lg:gap-8">
          {metrics.map(({ value, suffix, label, compact }, i)=> (
            <motion.div key={label} initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.5,delay:i*0.08,ease:[0.16,1,0.3,1] }} className="text-center p-6">
              <div className="text-4xl lg:text-5xl font-bold text-white mb-2 tracking-tight">
                <AnimatedCounter target={value} suffix={suffix} formatCompact={!!compact} />
              </div>
              <p className="text-sm text-brand-200/60 font-medium">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
