"use client";
import { motion } from "framer-motion";
import { Search, Video, FileText, Pill, ArrowRight } from "lucide-react";
import Link from "next/link";

const steps = [
  { num: 1, icon: Search, title: "Walk into an E-Clinic", desc: "Visit any M-Swasth phygital clinic near you. A trained nurse greets you and records your vitals." },
  { num: 2, icon: Video, title: "Video with a Doctor", desc: "Connect instantly with experienced specialists across 22+ departments through secure HD video." },
  { num: 3, icon: FileText, title: "Digital Prescription", desc: "Receive a detailed digital prescription, health advice, and follow-up schedule in your language." },
  { num: 4, icon: Pill, title: "Medicines & Follow-up", desc: "Get medicines dispensed at the clinic or nearby pharmacy. Automatic reminders for follow-ups." },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden section-py px-4 sm:px-6 lg:px-8 xl:px-16 bg-ms-darkblue">
      {/* Soft glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-brand-700/20 rounded-full blur-[120px]"/>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true,margin:"-80px" }} transition={{ duration:0.6,ease:[0.16,1,0.3,1] }} className="text-center mb-16">
          <span className="text-sm font-semibold text-ms-orange tracking-wide uppercase">How It Works</span>
          <h2 className="font-cano mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-tight tracking-tight">Care in 4 simple steps</h2>
          <p className="mt-4 text-ms-lightblue/80 text-lg max-w-xl mx-auto">From walking into a clinic to receiving treatment — seamless, digital, human.</p>
        </motion.div>

        {/* Timeline */}
        <div className="relative hidden lg:block mb-10">
          {/* Dashed connector segments — absolutely positioned between columns */}
          {/* Segment 1→2 */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
            style={{ originX: 0 }}
            className="absolute top-10 left-[16.6%] w-[16.6%] h-[2px]"
          >
            <div className="w-full h-full bg-brand-400/60" style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(52,211,153,0.7) 0px, rgba(52,211,153,0.7) 10px, transparent 10px, transparent 20px)", backgroundSize: "200% 100%" }}>
              <motion.div
                initial={{ backgroundPosition: "100% 0" }}
                whileInView={{ backgroundPosition: "0% 0" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1.2, ease: "linear", delay: 0.8 }}
                className="w-full h-full"
                style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(52,211,153,1) 0px, rgba(52,211,153,1) 10px, transparent 10px, transparent 20px)", backgroundSize: "200% 100%" }}
              />
            </div>
          </motion.div>

          {/* Segment 2→3 */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 2.0 }}
            style={{ originX: 0 }}
            className="absolute top-10 left-[41.6%] w-[16.6%] h-[2px]"
          >
            <div className="w-full h-full bg-brand-400/60" style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(52,211,153,0.7) 0px, rgba(52,211,153,0.7) 10px, transparent 10px, transparent 20px)", backgroundSize: "200% 100%" }}>
              <motion.div
                initial={{ backgroundPosition: "100% 0" }}
                whileInView={{ backgroundPosition: "0% 0" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1.2, ease: "linear", delay: 2.0 }}
                className="w-full h-full"
                style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(52,211,153,1) 0px, rgba(52,211,153,1) 10px, transparent 10px, transparent 20px)", backgroundSize: "200% 100%" }}
              />
            </div>
          </motion.div>

          {/* Segment 3→4 */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 3.2 }}
            style={{ originX: 0 }}
            className="absolute top-10 left-[66.6%] w-[16.6%] h-[2px]"
          >
            <div className="w-full h-full bg-brand-400/60" style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(52,211,153,0.7) 0px, rgba(52,211,153,0.7) 10px, transparent 10px, transparent 20px)", backgroundSize: "200% 100%" }}>
              <motion.div
                initial={{ backgroundPosition: "100% 0" }}
                whileInView={{ backgroundPosition: "0% 0" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1.2, ease: "linear", delay: 3.2 }}
                className="w-full h-full"
                style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(52,211,153,1) 0px, rgba(52,211,153,1) 10px, transparent 10px, transparent 20px)", backgroundSize: "200% 100%" }}
              />
            </div>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {steps.map(({ num, icon:Icon, title, desc }, i)=> (
            <div key={title} className="relative">
              {/* Number circle — pops in with spring */}
              <div className="flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                    delay: i * 1.2,
                  }}
                  className="w-20 h-20 rounded-full bg-ms-darkblue border-[3px] border-ms-orange flex items-center justify-center shadow-[0_0_20px_rgba(243,115,37,0.25)] z-10 mb-6"
                >
                  <span className="text-2xl font-bold text-white">{num}</span>
                </motion.div>
              </div>

              {/* Card — slides up and fades in after circle settles */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.7, delay: i * 1.2 + 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white rounded-[1.5rem] p-6 shadow-lift border border-charcoal-100/40 hover:shadow-2xl hover:-translate-y-1 hover:border-brand-200/40 transition-all duration-400"
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 1.2 + 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="w-12 h-12 rounded-2xl bg-ms-lightblue/30 flex items-center justify-center mb-4"
                >
                  <Icon className="w-6 h-6 text-ms-darkblue"/>
                </motion.div>
                <h3 className="text-lg font-semibold text-charcoal-900 mb-2">{title}</h3>
                <p className="text-sm text-charcoal-600 leading-relaxed">{desc}</p>
              </motion.div>
            </div>
          ))}
        </div>

        <motion.div initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }} transition={{ duration:0.6,delay:4.5 }} className="mt-12 text-center">
          <Link href="/how-it-works/" className="inline-flex items-center gap-2 px-7 py-4 bg-white text-brand-800 font-semibold rounded-2xl hover:bg-brand-50 transition-all duration-300 shadow-lift">
            Explore Full Journey <ArrowRight className="w-4 h-4"/>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
