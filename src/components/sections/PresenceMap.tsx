"use client";
import { motion } from "framer-motion";
import { MapPin, Users, Building2, TrendingUp } from "lucide-react";

const states = ["J&K","Punjab","Haryana","Delhi","Rajasthan","U.P.","Bihar","W.B.","Assam","Gujarat","M.P.","Maharashtra","Chhattisgarh","Odisha","Jharkhand","Karnataka","A.P.","Telangana","Tamil Nadu","Kerala","Goa"];

const highlights = [
  { icon: MapPin, label: "25+ States", sub: "National Coverage" },
  { icon: Building2, label: "5000+", sub: "E-Clinics Active" },
  { icon: Users, label: "1 Cr+", sub: "Consultations Done" },
  { icon: TrendingUp, label: "300+", sub: "Full-time Doctors" },
];

export default function PresenceMap() {
  return (
    <section className="section-py px-4 sm:px-6 lg:px-8 xl:px-16 bg-ivory">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text + Stats */}
          <div>
            <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true,margin:"-80px" }} transition={{ duration:0.6,ease:[0.16,1,0.3,1] }}>
              <span className="text-sm font-semibold text-ms-orange tracking-wide uppercase">Our Presence</span>
              <h2 className="font-cano mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-ms-darkblue leading-tight tracking-tight">We are in every corner of the country</h2>
              <p className="mt-4 text-charcoal-600 text-lg max-w-lg">From Kashmir to Kanyakumari, M-Swasth e-clinics bring specialist care to India's most underserved communities.</p>
            </motion.div>

            <div className="mt-10 grid grid-cols-2 gap-4">
              {highlights.map(({ icon:Icon, label, sub }, i) => (
                <motion.div key={label} initial={{ opacity:0,y:16 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.5,delay:i*0.1,ease:[0.16,1,0.3,1] }} className="flex items-center gap-4 p-4 rounded-2xl bg-white shadow-soft border border-charcoal-100/40">
                  <div className="w-12 h-12 rounded-2xl bg-ms-lightblue/30 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-ms-darkblue"/>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-charcoal-900">{label}</p>
                    <p className="text-xs text-charcoal-500">{sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Visual Map Grid */}
          <motion.div initial={{ opacity:0,x:30 }} whileInView={{ opacity:1,x:0 }} viewport={{ once:true,margin:"-80px" }} transition={{ duration:0.7,ease:[0.16,1,0.3,1] }} className="relative">
            {/* Background shape */}
            <div className="absolute inset-0 bg-brand-50 rounded-[2.5rem] -rotate-3 scale-95"/>
            <div className="relative bg-white rounded-[2.5rem] p-8 sm:p-10 shadow-lift border border-charcoal-100/40 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-200/20 rounded-full blur-[80px]"/>

              {/* Map dots visualization */}
              <div className="relative mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-charcoal-900">Active States</h3>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"/>
                    Live Network
                  </span>
                </div>

                {/* Stylized grid representing map */}
                <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-4 xl:grid-cols-5 gap-2">
                  {states.map((s, i) => (
                    <motion.div
                      key={s}
                      initial={{ opacity:0, scale:0.8 }}
                      whileInView={{ opacity:1, scale:1 }}
                      viewport={{ once:true }}
                      transition={{ duration:0.3, delay:i*0.03, ease:[0.16,1,0.3,1] }}
                      className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl bg-brand-50/60 border border-brand-100/40 hover:bg-brand-100/60 transition-colors"
                    >
                      <span className="w-2 h-2 rounded-full bg-brand-500 shrink-0"/>
                      <span className="text-[10px] font-semibold text-charcoal-700 leading-none">{s}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Mini timeline */}
              <div className="flex items-center gap-3 pt-4 border-t border-charcoal-100">
                <div className="flex -space-x-2">
                  {[0,1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-brand-100 border-2 border-white flex items-center justify-center">
                      <Users className="w-3 h-3 text-brand-600"/>
                    </div>
                  ))}
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-charcoal-800">300+ doctors connected</p>
                  <p className="text-[10px] text-charcoal-500">Across 22+ specialties in 17 languages</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-brand-600 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-white"/>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
