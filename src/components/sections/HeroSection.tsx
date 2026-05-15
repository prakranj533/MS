"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play, Video, MessageCircle, Stethoscope, Activity } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden gradient-hero">
      {/* Background pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <svg className="absolute w-full h-full opacity-[0.06]" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs><pattern id="g" width="60" height="60" patternUnits="userSpaceOnUse"><circle cx="30" cy="30" r="1.5" fill="white"/></pattern></defs>
          <rect width="800" height="600" fill="url(#g)"/>
        </svg>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-brand-400/8 blur-[140px]"/>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-16 w-full pt-28 pb-20 lg:pt-32 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div>
            <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.7,ease:[0.16,1,0.3,1] }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 mb-8">
              <span className="w-2 h-2 rounded-full bg-ms-orange animate-pulse"/>
              <span className="text-sm font-medium text-white/90">1 Crore+ Consultations Across 25+ States</span>
            </motion.div>
            <motion.h1 initial={{ opacity:0,y:30 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.8,delay:0.15,ease:[0.16,1,0.3,1] }} className="font-cano text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold text-white leading-[1.1] tracking-tight mb-6">
              Healthcare that reaches <span className="text-ms-orange">every Indian</span>, wherever they are
            </motion.h1>
            <motion.p initial={{ opacity:0,y:24 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.8,delay:0.3,ease:[0.16,1,0.3,1] }} className="text-lg sm:text-xl text-white/80 leading-relaxed max-w-xl mb-10">
              India's integrated digital healthcare platform. Trained nurses, experienced doctors, and telemedicine — connected through phygital e-clinics in rural and semi-urban India.
            </motion.p>
            <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.7,delay:0.5,ease:[0.16,1,0.3,1] }} className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact/" className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-ms-orange text-white font-semibold rounded-2xl hover:bg-ms-orange/90 transition-all duration-300 shadow-lift">
                Book a Consultation <ArrowRight className="w-4 h-4"/>
              </Link>
              <Link href="/how-it-works/" className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/10 backdrop-blur-sm text-white font-medium rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300">
                <Play className="w-4 h-4 fill-current"/> See How It Works
              </Link>
            </motion.div>
          </div>

          {/* Right: CSS Mockup Visual */}
          <motion.div initial={{ opacity:0,x:40 }} animate={{ opacity:1,x:0 }} transition={{ duration:0.9,delay:0.3,ease:[0.16,1,0.3,1] }} className="relative hidden lg:flex items-center justify-center">
            {/* Main device frame */}
            <div className="relative w-[420px] h-[320px] bg-white/10 backdrop-blur-md rounded-[2.5rem] border border-white/20 p-5 shadow-2xl">
              {/* Screen */}
              <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden relative">
                {/* Header bar */}
                <div className="h-12 bg-brand-50 flex items-center px-5 gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center">
                    <Stethoscope className="w-4 h-4 text-brand-600"/>
                  </div>
                  <div className="flex-1">
                    <div className="h-2 w-24 bg-brand-200 rounded-full"/>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-green-400"/>
                </div>
                {/* Video area */}
                <div className="p-5 flex gap-4">
                  <div className="w-28 h-36 bg-brand-50 rounded-2xl flex items-center justify-center">
                    <Video className="w-8 h-8 text-brand-300"/>
                  </div>
                  <div className="flex-1 space-y-3 pt-2">
                    <div className="h-2 w-full bg-charcoal-100 rounded-full"/>
                    <div className="h-2 w-3/4 bg-charcoal-100 rounded-full"/>
                    <div className="h-2 w-1/2 bg-charcoal-100 rounded-full"/>
                    <div className="mt-4 flex gap-2">
                      <div className="h-8 w-20 bg-brand-100 rounded-full"/>
                      <div className="h-8 w-20 bg-charcoal-100 rounded-full"/>
                    </div>
                  </div>
                </div>
                {/* Chat area */}
                <div className="px-5 pb-5 space-y-2">
                  <div className="flex gap-2 items-end">
                    <div className="bg-brand-50 rounded-2xl rounded-bl-sm px-4 py-2 max-w-[70%]">
                      <p className="text-xs text-brand-800 font-medium">Hello doctor, I have been having chest pain for 2 days...</p>
                    </div>
                  </div>
                  <div className="flex gap-2 items-end justify-end">
                    <div className="bg-brand-600 rounded-2xl rounded-br-sm px-4 py-2 max-w-[70%]">
                      <p className="text-xs text-white font-medium">I understand. Let me check your vitals first.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating chat bubbles */}
            <motion.div animate={{ y: [0,-8,0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute -top-4 -right-4 bg-white rounded-2xl rounded-tr-sm px-4 py-3 shadow-lg border border-charcoal-100/50">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-green-500"/>
                <span className="text-xs font-semibold text-charcoal-800">BP: 120/80 Normal</span>
              </div>
            </motion.div>
            <motion.div animate={{ y: [0,8,0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute -bottom-2 -left-8 bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-lg border border-charcoal-100/50">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-ms-green"/>
                <span className="text-xs font-semibold text-charcoal-800">17 Languages Supported</span>
              </div>
            </motion.div>
            <motion.div animate={{ y: [0,-6,0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} className="absolute top-1/2 -right-12 bg-ms-green text-white rounded-full px-4 py-2 shadow-lg">
              <span className="text-xs font-bold">300+ Doctors Online</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
