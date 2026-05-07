import PageHeader from "@/components/PageHeader";
import { Handshake, Building2, GraduationCap, Pill, Activity, Wifi, Landmark, HeartHandshake } from "lucide-react";

const partnerTypes = [
  { icon: Landmark, title: "Government & NHM", desc: "Working with National Health Mission and state governments to extend primary care infrastructure in underserved districts." },
  { icon: Building2, title: "CSR Foundations", desc: "Partnering with corporate social responsibility initiatives to fund and operate e-clinics in priority regions." },
  { icon: Pill, title: "Pharma & Diagnostics", desc: "Collaborations with pharmaceutical companies and diagnostic labs for affordable medicines and timely testing." },
  { icon: GraduationCap, title: "Medical Colleges", desc: "Tie-ups with teaching hospitals and medical colleges for specialist access and clinical training." },
  { icon: Wifi, title: "Telecom Partners", desc: "Working with telecom providers to ensure reliable connectivity at last-mile e-clinic locations." },
  { icon: HeartHandshake, title: "NGOs & Trusts", desc: "Community-level partnerships with NGOs for patient awareness, mobilization, and continuity of care." },
];

export default function PartnersPage() {
  return (
    <main className="flex-1">
      <PageHeader title="Our Partners" subtitle="Building India's digital healthcare ecosystem together — with governments, institutions, and communities." />
      <section className="section-py px-4 sm:px-6 lg:px-8 xl:px-16 bg-ivory">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-16 text-center">
            <span className="text-sm font-semibold text-brand-600 tracking-wide uppercase">Collaborate With Us</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-charcoal-900 leading-tight tracking-tight">Partnership opportunities</h2>
            <p className="mt-4 text-charcoal-600 text-lg max-w-2xl mx-auto">Join us in bringing quality healthcare to every corner of India.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-20">
            {partnerTypes.map(({ icon:Icon, title, desc }) => (
              <div key={title} className="card-elevated p-8 lg:p-10">
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-brand-600" />
                </div>
                <h3 className="text-xl font-semibold text-charcoal-900 mb-3">{title}</h3>
                <p className="text-charcoal-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="card-elevated p-8 sm:p-12 bg-brand-50/40 border-brand-100/50 text-center">
            <Handshake className="w-12 h-12 text-brand-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-charcoal-900 mb-3">Become a Partner</h3>
            <p className="text-charcoal-600 max-w-xl mx-auto mb-6">Whether you are a CSR foundation, healthcare institution, or government body — we would love to explore how we can collaborate.</p>
            <a href="/contact/" className="btn-primary">Get in Touch</a>
          </div>
        </div>
      </section>
    </main>
  );
}
