"use client";
import Link from "next/link";
import { useState, FormEvent } from "react";

export default function Contact() {
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!agreed) return;
    setLoading(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "f9b36396-4798-4702-9c35-1d3db6c881a7",
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          message: data.get("message"),
        }),
      });
      setSubmitted(true);
    } catch {
      alert("Something went wrong. Please try again or email us directly.");
    }
    setLoading(false);
  }

  return (
    <>
      <section className="bg-[var(--navy)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[var(--gold)] text-sm uppercase tracking-[0.3em] mb-3 font-semibold">Get in Touch</p>
          <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)]">Contact Us</h1>
        </div>
      </section>
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <div>
              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                  <div className="text-5xl mb-4">✅</div>
                  <h2 className="text-2xl font-bold text-green-800 font-[family-name:var(--font-playfair)] mb-2">Thank You!</h2>
                  <p className="text-green-700">We&apos;ve received your message and will get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-[var(--navy)] mb-2">Full Name *</label>
                    <input type="text" id="name" name="name" required
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)] transition-colors" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-[var(--navy)] mb-2">Email Address *</label>
                    <input type="email" id="email" name="email" required
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)] transition-colors" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-[var(--navy)] mb-2">Phone Number *</label>
                    <input type="tel" id="phone" name="phone" required
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)] transition-colors" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-[var(--navy)] mb-2">Message *</label>
                    <textarea id="message" name="message" rows={5} required
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)] transition-colors resize-none" />
                  </div>
                  {/* T&C Checkbox — CRM Required */}
                  <div className="flex items-start gap-3">
                    <input type="checkbox" id="agree" checked={agreed} onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-gray-300 text-[var(--gold)] focus:ring-[var(--gold)]" />
                    <label htmlFor="agree" className="text-sm text-gray-600 leading-relaxed">
                      I agree to the{" "}
                      <Link href="/terms" className="text-[var(--gold)] font-semibold hover:underline" target="_blank">
                        Terms and Conditions
                      </Link>
                      {" / "}
                      <Link href="/privacy" className="text-[var(--gold)] font-semibold hover:underline" target="_blank">
                        Privacy Policy
                      </Link>
                      {" "}of the website
                    </label>
                  </div>
                  <button type="submit" disabled={!agreed || loading}
                    className="w-full bg-[var(--gold)] hover:bg-[var(--gold-light)] disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3.5 rounded-lg font-semibold text-lg transition-all hover:-translate-y-0.5 hover:shadow-lg">
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-[var(--cream)] rounded-xl p-8 border border-[var(--gold)]/20">
                <h2 className="text-xl font-bold text-[var(--navy)] font-[family-name:var(--font-playfair)] mb-6">Contact Information</h2>
                <div className="space-y-4 text-gray-600">
                  <div>
                    <p className="font-semibold text-[var(--navy)] text-sm uppercase tracking-wider mb-1">Address</p>
                    <p>Tripathi Enterprise</p>
                    <p>B/154, Sector 23 And 24 Road</p>
                    <p>New Delhi, 110042, India</p>
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--navy)] text-sm uppercase tracking-wider mb-1">Email</p>
                    <a href="mailto:doxphillipx@gmail.com" className="text-[var(--gold)] hover:underline">doxphillipx@gmail.com</a>
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--navy)] text-sm uppercase tracking-wider mb-1">Phone</p>
                    <a href="tel:+918271544964" className="text-[var(--gold)] hover:underline">+91 82715 44964</a>
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--navy)] text-sm uppercase tracking-wider mb-1">Business Hours</p>
                    <p>Monday – Saturday: 10:00 AM – 7:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
              {/* Map */}
              <div className="rounded-xl overflow-hidden border border-gray-200 h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.5!2d77.15!3d28.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSector%2023%2C%20Rohini%2C%20New%20Delhi!5e0!3m2!1sen!2sin!4v1"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
