import PageHeader from "@/components/PageHeader";
import { Search, Video, FileText, Pill, ShieldCheck, Languages, CalendarDays } from "lucide-react";

const steps = [
  { num: "01", icon: Search, title: "Walk into an E-Clinic", desc: "Visit any M-Swasth phygital clinic in your area. No appointment needed. A trained nurse welcomes you and records your vitals — blood pressure, temperature, weight, and symptoms." },
  { num: "02", icon: Video, title: "Connect with a Doctor", desc: "The nurse helps you connect via secure HD video with a specialist from our network of 300+ doctors. Consultations happen in real-time, with the nurse assisting throughout." },
  { num: "03", icon: Languages, title: "Speak Your Language", desc: "Choose from 17 Indian languages. Our platform matches you with doctors who speak your language or provides trained interpreters for clear communication." },
  { num: "04", icon: FileText, title: "Digital Prescription", desc: "Receive a detailed digital prescription, health advice, and care plan directly on your phone. All records are stored securely for future visits." },
  { num: "05", icon: Pill, title: "Medicines & Diagnostics", desc: "Get prescribed medicines dispensed at the clinic or from partner pharmacies nearby. Diagnostic tests can be arranged at partner labs if needed." },
  { num: "06", icon: CalendarDays, title: "Follow-up Care", desc: "Automatic reminders for follow-ups. Revisit the same e-clinic or book a home visit. Your health journey is tracked continuously." },
];

export default function HowItWorksPage() {
  return (
    <main className="flex-1">
      <PageHeader title="How M-Swasth works" subtitle="From walking into a clinic to receiving treatment — a seamless journey designed for India's communities." />
      <section className="section-py px-4 sm:px-6 lg:px-8 xl:px-16 bg-ivory">
        <div className="max-w-[1440px] mx-auto">
          <div className="space-y-8 lg:space-y-0">
            {steps.map(({ num, icon:Icon, title, desc }, i) => (
              <div key={title} className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                <div className="lg:col-span-2 flex lg:justify-end">
                  <div className="flex items-center gap-4 lg:flex-col lg:items-end lg:gap-2">
                    <span className="text-4xl lg:text-5xl font-bold text-brand-200">{num}</span>
                    {i < steps.length - 1 && <div className="hidden lg:block w-px h-24 bg-brand-100 mt-2"/>}
                  </div>
                </div>
                <div className="lg:col-span-10">
                  <div className="card-elevated p-6 sm:p-8 flex gap-5 sm:gap-6">
                    <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-brand-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-charcoal-900 mb-2">{title}</h3>
                      <p className="text-charcoal-600 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 card-elevated p-8 sm:p-10 bg-brand-50/40 border-brand-100/50">
            <div className="flex items-start gap-4">
              <ShieldCheck className="w-8 h-8 text-brand-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-lg font-semibold text-charcoal-900 mb-2">Built on Trust & Compliance</h3>
                <p className="text-charcoal-600 leading-relaxed">Every consultation follows NABH-aligned clinical protocols. Patient data is encrypted and stored in compliance with Indian healthcare regulations. Our platform is ISO 27001 certified and recognized by the Ministry of Health and Family Welfare.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
