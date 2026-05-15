"use client";
import { motion } from "framer-motion";
import { Smartphone, HeartPulse, HandCoins } from "lucide-react";

const props = [
  { icon: Smartphone, title: "Virtual OPD", desc: "Consult experienced doctors via video from any phygital e-clinic near you. No travel, no queues." },
  { icon: HeartPulse, title: "Preventive Care", desc: "Regular screenings, health education, and early intervention to keep communities healthy." },
  { icon: HandCoins, title: "Micro-Insurance", desc: "Affordable digital health coverage designed for low-income families across rural India." },
];

export default function ValueProp() {
  return (
    <section className="section-py px-4 sm:px-6 lg:px-8 xl:px-16">
      <div className="max-w-[1440px] mx-auto">
        <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true,margin:"-80px" }} transition={{ duration:0.6,ease:[0.16,1,0.3,1] }} className="text-center mb-16">
          <span className="text-sm font-semibold text-ms-orange tracking-wide uppercase">What We Do</span>
          <h2 className="font-cano mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-ms-darkblue leading-tight tracking-tight">Three pillars of care for Bharat</h2>
          <p className="mt-4 text-charcoal-600 text-lg max-w-2xl mx-auto">An integrated ecosystem combining technology, trained healthcare workers, and community trust.</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {props.map(({ icon:Icon,title,desc },i)=> (
            <motion.div key={title} initial={{ opacity:0,y:24 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true,margin:"-50px" }} transition={{ duration:0.6,delay:i*0.1,ease:[0.16,1,0.3,1] }} className="bg-white rounded-[1.5rem] p-8 lg:p-10 shadow-soft border border-charcoal-100/60 hover:shadow-lift hover:-translate-y-1 hover:border-brand-200/40 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-ms-lightblue/30 flex items-center justify-center mb-6">
                <Icon className="w-7 h-7 text-ms-darkblue"/>
              </div>
              <h3 className="text-xl font-semibold text-charcoal-900 mb-3">{title}</h3>
              <p className="text-charcoal-600 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
