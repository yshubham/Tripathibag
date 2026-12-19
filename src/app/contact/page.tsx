"use client";
import Link from "next/link";
import { useState, FormEvent } from "react";

export default function Contact() {
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [k: string]: string }>({});

  const emailRe = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const phoneRe = /^[6-9]\d{9}$/; // Indian mobile: starts 6-9, exactly 10 digits

  function normalizePhone(raw: string): string {
    let p = raw.replace(/[\s\-()]/g, "");
    if (p.startsWith("+91")) p = p.slice(3);
    else if (p.startsWith("91") && p.length === 12) p = p.slice(2);
    return p;
  }

  function validate(name: string, email: string, phone: string, message: string) {
    const errs: { [k: string]: string } = {};
    if (!name.trim()) errs.name = "Please enter your full name.";
    else if (name.trim().length < 2) errs.name = "Name must be at least 2 characters.";

    if (!email.trim()) errs.email = "Please enter your email address.";
    else if (!emailRe.test(email.trim())) errs.email = "Please enter a valid email address (e.g. name@example.com).";

    const p = normalizePhone(phone);
    if (!p) errs.phone = "Please enter your phone number.";
    else if (!/^\d+$/.test(p)) errs.phone = "Phone number should contain only digits.";
    else if (!phoneRe.test(p)) errs.phone = "Enter a valid 10-digit Indian mobile number (starting 6-9).";

    if (!message.trim()) errs.message = "Please enter a message.";
    else if (message.trim().length < 10) errs.message = "Message must be at least 10 characters.";

    return errs;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!agreed) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const phone = String(data.get("phone") || "");
    const message = String(data.get("message") || "");

    const errs = validate(name, email, phone, message);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    try {
      const res = await fetch("https://formsubmit.co/ajax/doxphillipx@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
          _subject: "New Contact Enquiry — Tripathi Enterprise Website",
          _template: "table",
          _captcha: "false",
        }),
      });
      const result = await res.json();
      if (result.success === "true" || result.success === true) {
        setSubmitted(true);
      } else {
        alert(result.message || "Submission failed. Please try again or email us directly.");
      }
    } catch {
      alert("Something went wrong. Please try again or email us directly.");
    }
    setLoading(false);
  }

  const inputCls = (field: string) =>
    `w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-1 transition-colors ${
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-red-400"
        : "border-gray-200 focus:border-[var(--gold)] focus:ring-[var(--gold)]"
    }`;

  const ErrMsg = ({ field }: { field: string }) =>
    errors[field] ? (
      <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
        <span>⚠</span> {errors[field]}
      </p>
    ) : null;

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
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-[var(--navy)] mb-2">Full Name *</label>
                    <input type="text" id="name" name="name" required minLength={2} maxLength={100}
                      placeholder="Your full name"
                      className={inputCls("name")} />
                    <ErrMsg field="name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-[var(--navy)] mb-2">Email Address *</label>
                    <input type="email" id="email" name="email" required
                      placeholder="name@example.com"
                      className={inputCls("email")} />
                    <ErrMsg field="email" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-[var(--navy)] mb-2">Phone Number *</label>
                    <input type="tel" id="phone" name="phone" required inputMode="tel"
                      placeholder="10-digit mobile number (e.g. 9876543210)"
                      className={inputCls("phone")} />
                    <ErrMsg field="phone" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-[var(--navy)] mb-2">Message *</label>
                    <textarea id="message" name="message" rows={5} required minLength={10} maxLength={2000}
                      placeholder="How can we help you?"
                      className={`${inputCls("message")} resize-none`} />
                    <ErrMsg field="message" />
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
