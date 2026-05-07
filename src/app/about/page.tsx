import PageHeader from "@/components/PageHeader";
import { Target, Heart, Globe, Zap } from "lucide-react";

const values = [
  { icon: Heart, title: "Human First", desc: "Technology serves people. Every design, protocol, and decision starts with patient dignity." },
  { icon: Globe, title: "Inclusive by Design", desc: "Built for India's diversity — languages, geographies, incomes, and literacy levels." },
  { icon: Zap, title: "Frugal Innovation", desc: "Maximum health impact at minimum cost. Scalable solutions for Bharat." },
  { icon: Target, title: "Evidence Driven", desc: "Clinical protocols aligned with NABH standards. Data-informed, outcome-focused." },
];

export default function AboutPage() {
  return (
    <main className="flex-1">
      <PageHeader title="Reimagining healthcare for Bharat" subtitle="M-Swasth was founded on a simple belief: every Indian deserves access to quality healthcare, regardless of where they live or what they earn." />
      <section className="section-py px-4 sm:px-6 lg:px-8 xl:px-16 bg-ivory">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
            <div>
              <span className="text-sm font-semibold text-brand-600 tracking-wide uppercase">Our Story</span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-charcoal-900 leading-tight tracking-tight">From a single clinic to a national movement</h2>
              <div className="mt-6 space-y-4 text-charcoal-600 leading-relaxed">
                <p>M-Swasth began with a question: why should a farmer in Bihar travel 200 kilometers to see a cardiologist? Why should a mother in rural Andhra Pradesh wait months for a paediatric consultation?</p>
                <p>We built a model that combines trained nurses, video telemedicine, and digital infrastructure to bring specialist care to the last mile. Today, that model operates across 25+ states, 5000+ e-clinics, and has delivered over 1 crore consultations.</p>
                <p>We are not just a telemedicine company. We are a healthcare ecosystem — integrating preventive care, primary treatment, diagnostics, and micro-insurance into one seamless platform.</p>
              </div>
            </div>
            <div className="card-elevated p-8 lg:p-10 bg-brand-50/40">
              <h3 className="text-xl font-semibold text-charcoal-900 mb-6">Mission & Vision</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold shrink-0">M</div>
                  <div>
                    <h4 className="font-semibold text-charcoal-900">Mission</h4>
                    <p className="text-sm text-charcoal-600 mt-1">To make quality healthcare accessible, affordable, and reliable for every Indian through integrated digital and physical care networks.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold shrink-0">V</div>
                  <div>
                    <h4 className="font-semibold text-charcoal-900">Vision</h4>
                    <p className="text-sm text-charcoal-600 mt-1">A India where no one is more than 5 kilometers away from quality primary and specialist healthcare.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <span className="text-sm font-semibold text-brand-600 tracking-wide uppercase">Core Values</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-charcoal-900 leading-tight tracking-tight">What drives us</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon:Icon, title, desc }, i) => (
              <div key={title} className="card-elevated p-6 lg:p-8">
                <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-brand-600" />
                </div>
                <h3 className="text-lg font-semibold text-charcoal-900 mb-2">{title}</h3>
                <p className="text-sm text-charcoal-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
