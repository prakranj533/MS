import PageHeader from "@/components/PageHeader";
import { Star, Quote } from "lucide-react";

const stories = [
  { name: "Ramesh Yadav", role: "Farmer, Bihar", text: "I never thought I could consult a city specialist from my village. The nurse at the e-clinic helped me connect with a cardiologist. It saved my life.", stars: 5 },
  { name: "Lakshmi Devi", role: "Homemaker, Andhra Pradesh", text: "My daughter gets paediatric checkups regularly now. No travel, no waiting. The doctor speaks Telugu. It feels like the clinic came to us.", stars: 5 },
  { name: "Shankar Patil", role: "Shop Owner, Maharashtra", text: "Affordable and trustworthy. I got my diabetes managed without spending thousands on travel to Pune. M-Swasth is real healthcare for common people.", stars: 5 },
  { name: "Fatima Begum", role: "Tailor, West Bengal", text: "The digital prescription comes straight to my phone. I can show it at any pharmacy. For someone who cannot read English, the nurse explains everything in Bengali.", stars: 5 },
  { name: "Karan Singh", role: "Student, Rajasthan", text: "I got my eye checkup done at the e-clinic near college. The ophthalmologist recommended glasses and I collected them the same week. So convenient.", stars: 5 },
  { name: "Anita Kumari", role: "ASHA Worker, Odisha", text: "As a community health worker, I refer patients to M-Swasth e-clinics. The follow-up system ensures people actually complete their treatment.", stars: 5 },
];

export default function TestimonialsPage() {
  return (
    <main className="flex-1">
      <PageHeader title="Patient Stories" subtitle="Real experiences from real people across India — stories of hope, healing, and accessible care." />
      <section className="section-py px-4 sm:px-6 lg:px-8 xl:px-16 bg-ivory">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {stories.map(({ name, role, text, stars }, i) => (
              <div key={name} className="card-elevated p-8 flex flex-col">
                <Quote className="w-8 h-8 text-brand-200 mb-4" />
                <p className="text-charcoal-700 leading-relaxed mb-6 flex-1">{text}</p>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: stars }).map((_,j) => (
                    <Star key={j} className="w-4 h-4 text-warm-400 fill-warm-400" />
                  ))}
                </div>
                <div className="pt-4 border-t border-charcoal-100">
                  <p className="font-semibold text-charcoal-900">{name}</p>
                  <p className="text-sm text-charcoal-500">{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
