"use client";
import { motion } from "framer-motion";
import { Heart, Brain, Baby, Bone, Eye, Activity, Stethoscope, Pill, Microscope, FlaskConical, Ear, Wind } from "lucide-react";

const specialties = [
  { icon: Heart, label: "Cardiology" },
  { icon: Brain, label: "Neurology" },
  { icon: Baby, label: "Paediatrics" },
  { icon: Bone, label: "Orthopaedics" },
  { icon: Eye, label: "Ophthalmology" },
  { icon: Activity, label: "General Medicine" },
  { icon: Stethoscope, label: "ENT" },
  { icon: Pill, label: "Dermatology" },
  { icon: Microscope, label: "Oncology" },
  { icon: FlaskConical, label: "Pathology" },
  { icon: Ear, label: "Audiology" },
  { icon: Wind, label: "Pulmonology" },
];

export default function Specialties() {
  return (
    <section className="section-py px-4 sm:px-6 lg:px-8 xl:px-16 bg-ivory">
      <div className="max-w-[1440px] mx-auto">
        <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true,margin:"-80px" }} transition={{ duration:0.6,ease:[0.16,1,0.3,1] }} className="text-center mb-16">
          <span className="text-sm font-semibold text-ms-orange tracking-wide uppercase">Medical Specialties</span>
          <h2 className="font-cano mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-ms-darkblue leading-tight tracking-tight">22+ departments, one platform</h2>
          <p className="mt-4 text-charcoal-600 text-lg max-w-2xl mx-auto">Expert doctors across every major specialty. Care delivered in 17 Indian languages.</p>
        </motion.div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {specialties.map(({ icon:Icon, label },i)=> (
            <motion.div key={label} initial={{ opacity:0,scale:0.95 }} whileInView={{ opacity:1,scale:1 }} viewport={{ once:true }} transition={{ duration:0.4,delay:i*0.04,ease:[0.16,1,0.3,1] }} className="bg-white rounded-[1.25rem] p-6 flex flex-col items-center text-center gap-4 shadow-soft border border-charcoal-100/60 hover:shadow-lift hover:-translate-y-0.5 hover:border-brand-200/40 transition-all duration-300 cursor-default">
              <div className="w-14 h-14 rounded-2xl bg-ms-lightblue/30 flex items-center justify-center">
                <Icon className="w-7 h-7 text-ms-darkblue"/>
              </div>
              <span className="text-sm font-semibold text-charcoal-800">{label}</span>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {["Hindi","Tamil","Telugu","Marathi","Bengali","Kannada","Malayalam","Gujarati","Odia","Punjabi","Assamese","Urdu","+5 more"].map(l=> (
            <span key={l} className="px-3 py-1.5 rounded-lg bg-white border border-charcoal-100 text-xs font-medium text-charcoal-600">{l}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
