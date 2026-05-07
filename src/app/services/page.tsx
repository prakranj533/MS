import PageHeader from "@/components/PageHeader";
import { Heart, Brain, Baby, Bone, Eye, Activity, Stethoscope, Pill, Microscope, FlaskConical, Ear, Wind, ShieldPlus, Smartphone, Banknote } from "lucide-react";

const services = [
  { icon: Smartphone, title: "Virtual OPD", desc: "Real-time video consultations with specialists across 22+ departments. Accessible from any e-clinic." },
  { icon: ShieldPlus, title: "Preventive Healthcare", desc: "Regular screenings, vaccination drives, health education, and community wellness programs." },
  { icon: Stethoscope, title: "Primary Care", desc: "First-contact diagnosis and treatment for common ailments, chronic disease management." },
  { icon: Banknote, title: "Digital Micro-Insurance", desc: "Affordable health coverage designed for low-income families and rural communities." },
  { icon: FlaskConical, title: "Diagnostic Services", desc: "Lab test bookings, sample collection coordination, and digital report delivery." },
  { icon: Pill, title: "Medicine Dispensation", desc: "In-clinic pharmacy and partnerships with local chemists for prescribed medicines." },
];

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

export default function ServicesPage() {
  return (
    <main className="flex-1">
      <PageHeader title="Services & Specialties" subtitle="Comprehensive healthcare services designed for accessibility, affordability, and quality across India." />
      <section className="section-py px-4 sm:px-6 lg:px-8 xl:px-16 bg-ivory">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-16">
            <span className="text-sm font-semibold text-brand-600 tracking-wide uppercase">Our Services</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-charcoal-900 leading-tight tracking-tight">Integrated care, end-to-end</h2>
            <p className="mt-4 text-charcoal-600 text-lg max-w-2xl">From consultation to prescription to follow-up — everything you need, connected.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-24">
            {services.map(({ icon:Icon, title, desc }, i) => (
              <div key={title} className="card-elevated p-8 lg:p-10">
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-brand-600" />
                </div>
                <h3 className="text-xl font-semibold text-charcoal-900 mb-3">{title}</h3>
                <p className="text-charcoal-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mb-16">
            <span className="text-sm font-semibold text-brand-600 tracking-wide uppercase">Medical Specialties</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-charcoal-900 leading-tight tracking-tight">22+ departments covered</h2>
            <p className="mt-4 text-charcoal-600 text-lg max-w-2xl">Expert doctors across every major specialty, available via video consultation.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {specialties.map(({ icon:Icon, label }, i) => (
              <div key={label} className="card-elevated p-6 flex flex-col items-center text-center gap-4 hover:shadow-lift hover:-translate-y-0.5 hover:border-brand-200/40 transition-all duration-300 cursor-default">
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-brand-600" />
                </div>
                <span className="text-sm font-semibold text-charcoal-800">{label}</span>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {["Hindi","Tamil","Telugu","Marathi","Bengali","Kannada","Malayalam","Gujarati","Odia","Punjabi","Assamese","Urdu","+5 more"].map(l=> (
              <span key={l} className="px-3 py-1.5 rounded-lg bg-white border border-charcoal-100 text-xs font-medium text-charcoal-600">{l}</span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
