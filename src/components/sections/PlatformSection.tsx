"use client";
import { motion } from "framer-motion";
import { MessageSquare, Shield, Users, Zap, Globe, Heart } from "lucide-react";

const features = [
  { icon: MessageSquare, title: "HD Video Consultation", desc: "Crystal-clear video calls with specialists in 17 Indian languages." },
  { icon: Shield, title: "End-to-End Encryption", desc: "HIPAA-grade security for every patient interaction and health record." },
  { icon: Users, title: "Nurse-Assisted Model", desc: "Trained nurses at every e-clinic ensure smooth technology handoff." },
  { icon: Zap, title: "Instant Prescriptions", desc: "Digital prescriptions delivered to your phone within minutes." },
  { icon: Globe, title: "Works on Any Network", desc: "Optimized for 2G/3G connectivity in rural and semi-urban India." },
  { icon: Heart, title: "Continuous Care Tracking", desc: "Follow-up reminders, health records, and chronic disease monitoring." },
];

export default function PlatformSection() {
  return (
    <section className="section-py px-4 sm:px-6 lg:px-8 xl:px-16 bg-ivory">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Phone Mockup */}
          <motion.div initial={{ opacity:0,x:-30 }} whileInView={{ opacity:1,x:0 }} viewport={{ once:true,margin:"-80px" }} transition={{ duration:0.7,ease:[0.16,1,0.3,1] }} className="relative flex justify-center">
            <div className="relative w-[280px] h-[560px] bg-charcoal-900 rounded-[3rem] p-3 shadow-2xl">
              {/* Notch */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-charcoal-900 rounded-b-xl z-10"/>
              {/* Screen */}
              <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                {/* App Header */}
                <div className="h-14 bg-brand-600 flex items-center px-5 gap-3 pt-2">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <Heart className="w-4 h-4 text-white"/>
                  </div>
                  <span className="text-white font-semibold text-sm">M-Swasth</span>
                  <div className="ml-auto flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-white/60"/>
                    <div className="w-2 h-2 rounded-full bg-white/60"/>
                    <div className="w-2 h-2 rounded-full bg-white/60"/>
                  </div>
                </div>
                {/* Doctor Card */}
                <div className="mx-4 mt-4 p-4 bg-brand-50 rounded-2xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-brand-200 flex items-center justify-center">
                      <Users className="w-5 h-5 text-brand-700"/>
                    </div>
                    <div>
                      <div className="h-2 w-24 bg-brand-300 rounded-full"/>
                      <div className="h-1.5 w-16 bg-brand-200 rounded-full mt-1.5"/>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-7 flex-1 bg-brand-600 rounded-full"/>
                    <div className="h-7 flex-1 bg-brand-100 rounded-full"/>
                  </div>
                </div>
                {/* Stats Row */}
                <div className="mx-4 mt-3 grid grid-cols-3 gap-2">
                  <div className="p-2 bg-charcoal-50 rounded-xl text-center">
                    <div className="h-2 w-6 bg-charcoal-300 rounded-full mx-auto mb-1"/>
                    <div className="h-1.5 w-10 bg-charcoal-200 rounded-full mx-auto"/>
                  </div>
                  <div className="p-2 bg-charcoal-50 rounded-xl text-center">
                    <div className="h-2 w-6 bg-charcoal-300 rounded-full mx-auto mb-1"/>
                    <div className="h-1.5 w-10 bg-charcoal-200 rounded-full mx-auto"/>
                  </div>
                  <div className="p-2 bg-charcoal-50 rounded-xl text-center">
                    <div className="h-2 w-6 bg-charcoal-300 rounded-full mx-auto mb-1"/>
                    <div className="h-1.5 w-10 bg-charcoal-200 rounded-full mx-auto"/>
                  </div>
                </div>
                {/* Chat Bubbles */}
                <div className="mx-4 mt-3 space-y-2">
                  <div className="bg-brand-50 rounded-2xl rounded-bl-sm px-3 py-2 max-w-[80%]">
                    <div className="h-1.5 w-full bg-brand-200 rounded-full mb-1"/>
                    <div className="h-1.5 w-2/3 bg-brand-200 rounded-full"/>
                  </div>
                  <div className="bg-brand-600 rounded-2xl rounded-br-sm px-3 py-2 max-w-[80%] ml-auto">
                    <div className="h-1.5 w-full bg-white/40 rounded-full mb-1"/>
                    <div className="h-1.5 w-1/2 bg-white/40 rounded-full"/>
                  </div>
                </div>
                {/* Bottom Nav */}
                <div className="absolute bottom-0 left-0 right-0 h-14 bg-white border-t border-charcoal-100 flex items-center justify-around px-4">
                  <div className="w-8 h-8 rounded-xl bg-brand-100"/>
                  <div className="w-8 h-8 rounded-xl bg-brand-600"/>
                  <div className="w-8 h-8 rounded-xl bg-charcoal-100"/>
                  <div className="w-8 h-8 rounded-xl bg-charcoal-100"/>
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <motion.div animate={{ y: [0,-6,0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="absolute -top-2 -right-4 bg-white rounded-2xl px-4 py-2 shadow-lg border border-charcoal-100/50">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400"/>
                <span className="text-xs font-bold text-charcoal-800">Live Consultation</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Features */}
          <div>
            <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true,margin:"-80px" }} transition={{ duration:0.6,ease:[0.16,1,0.3,1] }}>
              <span className="text-sm font-semibold text-ms-orange tracking-wide uppercase">The Platform</span>
              <h2 className="font-cano mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-ms-darkblue leading-tight tracking-tight">Leave the healthcare headaches to us</h2>
              <p className="mt-4 text-charcoal-600 text-lg max-w-lg">Our platform handles the complexity — so patients, nurses, and doctors can focus on what matters: better health outcomes.</p>
            </motion.div>
            <div className="mt-10 grid sm:grid-cols-2 gap-4">
              {features.map(({ icon:Icon, title, desc }, i) => (
                <motion.div key={title} initial={{ opacity:0,y:16 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ duration:0.5,delay:i*0.08,ease:[0.16,1,0.3,1] }} className="flex gap-4 p-4 rounded-2xl hover:bg-white hover:shadow-soft transition-all duration-300">
                  <div className="w-11 h-11 rounded-2xl bg-ms-lightblue/30 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-ms-darkblue"/>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-charcoal-900 mb-1">{title}</h3>
                    <p className="text-xs text-charcoal-600 leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
