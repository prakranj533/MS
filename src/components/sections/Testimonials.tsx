"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  { name: "Ramesh Yadav", role: "Farmer, Bihar", text: "I never thought I could consult a city specialist from my village. The nurse at the e-clinic helped me connect with a cardiologist. It saved my life.", stars: 5 },
  { name: "Lakshmi Devi", role: "Homemaker, Andhra Pradesh", text: "My daughter gets paediatric checkups regularly now. No travel, no waiting. The doctor speaks Telugu. It feels like the clinic came to us.", stars: 5 },
  { name: "Shankar Patil", role: "Shop Owner, Maharashtra", text: "Affordable and trustworthy. I got my diabetes managed without spending thousands on travel to Pune. M-Swasth is real healthcare for common people.", stars: 5 },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setIdx((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <section className="section-py px-4 sm:px-6 lg:px-8 xl:px-16 bg-ivory">
      <div className="max-w-[1440px] mx-auto">
        <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true,margin:"-80px" }} transition={{ duration:0.6,ease:[0.16,1,0.3,1] }} className="text-center mb-14">
          <span className="text-sm font-semibold text-ms-orange tracking-wide uppercase">Patient Stories</span>
          <h2 className="font-cano mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-ms-darkblue leading-tight tracking-tight">Real people, real impact</h2>
        </motion.div>
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div key={idx} initial={{ opacity:0,x:30 }} animate={{ opacity:1,x:0 }} exit={{ opacity:0,x:-30 }} transition={{ duration:0.4,ease:[0.16,1,0.3,1] }} className="bg-white rounded-[2rem] p-8 sm:p-12 lg:p-16 text-center shadow-soft border border-charcoal-100/40">
              <Quote className="w-10 h-10 text-ms-lightblue mx-auto mb-6"/>
              <p className="text-xl sm:text-2xl text-charcoal-800 leading-relaxed font-medium mb-8">{testimonials[idx].text}</p>
              <div className="flex items-center justify-center gap-1 mb-4">
                {Array.from({ length: testimonials[idx].stars }).map((_,i)=> (
                  <Star key={i} className="w-4 h-4 text-warm-400 fill-warm-400"/>
                ))}
              </div>
              <p className="font-semibold text-charcoal-900">{testimonials[idx].name}</p>
              <p className="text-sm text-charcoal-500">{testimonials[idx].role}</p>
            </motion.div>
          </AnimatePresence>
          <div className="flex items-center justify-center gap-3 mt-8">
            <button onClick={prev} className="w-10 h-10 rounded-full border border-charcoal-200 flex items-center justify-center text-charcoal-600 hover:bg-charcoal-100 transition-colors"><ChevronLeft className="w-4 h-4"/></button>
            {testimonials.map((_,i)=> (
              <button key={i} onClick={()=>setIdx(i)} className={`w-2.5 h-2.5 rounded-full transition-all ${i===idx ? "bg-ms-darkblue w-6" : "bg-charcoal-300"}`}/>
            ))}
            <button onClick={next} className="w-10 h-10 rounded-full border border-charcoal-200 flex items-center justify-center text-charcoal-600 hover:bg-charcoal-100 transition-colors"><ChevronRight className="w-4 h-4"/></button>
          </div>
        </div>
      </div>
    </section>
  );
}
