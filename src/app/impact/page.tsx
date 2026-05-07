import PageHeader from "@/components/PageHeader";
import AnimatedCounter from "@/components/AnimatedCounter";

const metrics = [
  { value: 10000000, suffix: "+", label: "Doctor Consultations", compact: true },
  { value: 25, suffix: "+", label: "States Covered" },
  { value: 300, suffix: "+", label: "Full-time Doctors" },
  { value: 22, suffix: "+", label: "Medical Specialties" },
  { value: 17, suffix: "", label: "Indian Languages" },
  { value: 5000, suffix: "+", label: "E-Clinics & Partners" },
];

const states = ["Jammu & Kashmir","Punjab","Haryana","Delhi","Rajasthan","Uttar Pradesh","Bihar","West Bengal","Assam","Gujarat","Madhya Pradesh","Maharashtra","Chhattisgarh","Odisha","Jharkhand","Karnataka","Andhra Pradesh","Telangana","Tamil Nadu","Kerala","Goa"];

export default function ImpactPage() {
  return (
    <main className="flex-1">
      <PageHeader title="Impact & Presence" subtitle="Real numbers. Real reach. Real lives changed across India." />
      <section className="section-py px-4 sm:px-6 lg:px-8 xl:px-16 bg-ivory">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-16">
            <span className="text-sm font-semibold text-brand-600 tracking-wide uppercase">By The Numbers</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-charcoal-900 leading-tight tracking-tight">Scaling healthcare for Bharat</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 lg:gap-8 mb-24">
            {metrics.map(({ value, suffix, label, compact }, i) => (
              <div key={label} className="card-elevated p-8 text-center">
                <div className="text-3xl lg:text-4xl font-bold text-brand-700 mb-2 tracking-tight">
                  <AnimatedCounter target={value} suffix={suffix} formatCompact={!!compact} />
                </div>
                <p className="text-sm text-charcoal-600 font-medium">{label}</p>
              </div>
            ))}
          </div>

          <div className="mb-16">
            <span className="text-sm font-semibold text-brand-600 tracking-wide uppercase">Our Presence</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-charcoal-900 leading-tight tracking-tight">Reaching 25+ states</h2>
            <p className="mt-4 text-charcoal-600 text-lg max-w-2xl">From Kashmir to Kanyakumari, M-Swasth e-clinics bring specialist care to underserved communities.</p>
          </div>
          <div className="card-elevated p-8 sm:p-12">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {states.map((s) => (
                <div key={s} className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-brand-50/60 border border-brand-100/40">
                  <span className="w-2 h-2 rounded-full bg-brand-500 shrink-0"/>
                  <span className="text-sm font-medium text-charcoal-800">{s}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-600 text-white text-sm font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-300 animate-pulse"/>5000+ E-Clinics Operational
              </span>
              <span className="px-4 py-2 rounded-full bg-charcoal-100 text-charcoal-600 text-sm font-medium">+ More states launching soon</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
