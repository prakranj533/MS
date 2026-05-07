"use client";
import PageHeader from "@/components/PageHeader";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="flex-1">
      <PageHeader title="Contact Us" subtitle="Book a consultation, explore partnerships, or simply reach out. We are here to help." />
      <section className="section-py px-4 sm:px-6 lg:px-8 xl:px-16 bg-ivory">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-charcoal-900 mb-6">Contact Information</h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-brand-600" />
                    </div>
                    <div>
                      <p className="font-medium text-charcoal-900">Headquarters</p>
                      <p className="text-sm text-charcoal-600">Bengaluru, Karnataka, India</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-brand-600" />
                    </div>
                    <div>
                      <p className="font-medium text-charcoal-900">Phone</p>
                      <p className="text-sm text-charcoal-600">1800-XXX-XXXX (Toll Free)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-brand-600" />
                    </div>
                    <div>
                      <p className="font-medium text-charcoal-900">Email</p>
                      <p className="text-sm text-charcoal-600">hello@m-swasth.in</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-brand-600" />
                    </div>
                    <div>
                      <p className="font-medium text-charcoal-900">Working Hours</p>
                      <p className="text-sm text-charcoal-600">Mon - Sat: 8:00 AM - 8:00 PM IST</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card-elevated p-6 bg-brand-50/40 border-brand-100/50">
                <h4 className="font-semibold text-charcoal-900 mb-2">Emergency?</h4>
                <p className="text-sm text-charcoal-600 mb-4">For medical emergencies, please visit your nearest hospital or call 108 ambulance services.</p>
                <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-red-50 text-red-700 text-xs font-medium">M-Swasth is not for emergencies</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="card-elevated p-8 sm:p-10">
                <h3 className="text-xl font-semibold text-charcoal-900 mb-6">Send a Message</h3>
                <form className="space-y-5" onSubmit={(e)=>e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-charcoal-700 mb-1.5">Full Name</label>
                      <input type="text" className="w-full px-4 py-3 rounded-xl border border-charcoal-200 bg-white text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm" placeholder="Your name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal-700 mb-1.5">Phone Number</label>
                      <input type="tel" className="w-full px-4 py-3 rounded-xl border border-charcoal-200 bg-white text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm" placeholder="+91 ..." />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-700 mb-1.5">Email</label>
                    <input type="email" className="w-full px-4 py-3 rounded-xl border border-charcoal-200 bg-white text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm" placeholder="you@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-700 mb-1.5">I am interested in</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-charcoal-200 bg-white text-charcoal-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm">
                      <option>Booking a Consultation</option>
                      <option>Partnering with M-Swasth</option>
                      <option>Career Opportunities</option>
                      <option>Media & Press</option>
                      <option>General Enquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-700 mb-1.5">Message</label>
                    <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-charcoal-200 bg-white text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm resize-none" placeholder="How can we help you?"></textarea>
                  </div>
                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    <Send className="w-4 h-4" /> Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
