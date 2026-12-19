export default function About() {
  return (
    <>
      <section className="bg-[var(--navy)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[var(--gold)] text-sm uppercase tracking-[0.3em] mb-3 font-semibold">Our Story</p>
          <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)]">About Tripathi Enterprise</h1>
        </div>
      </section>
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-gray-600 leading-relaxed">
          <p className="text-lg">
            <strong className="text-[var(--navy)]">Tripathi Enterprise</strong> is a New Delhi-based company specializing in the
            design, manufacture, and distribution of premium-quality bags and luggage. With over a decade of experience in the
            industry, we have built a reputation for delivering products that blend style, functionality, and durability.
          </p>
          <div className="grid md:grid-cols-2 gap-12 py-8">
            <div>
              <h2 className="text-2xl font-bold text-[var(--navy)] font-[family-name:var(--font-playfair)] mb-4">Our Mission</h2>
              <p>To provide every customer with bags that are not just accessories but reliable companions — crafted with
                 the finest materials, designed for real-world use, and priced fairly for the Indian market.</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[var(--navy)] font-[family-name:var(--font-playfair)] mb-4">Our Vision</h2>
              <p>To become India&apos;s most trusted name in bags and luggage, known for uncompromising quality and
                 customer-centric values across every product we create.</p>
            </div>
          </div>
          <div className="bg-[var(--cream)] rounded-xl p-8 border border-[var(--gold)]/20">
            <h2 className="text-2xl font-bold text-[var(--navy)] font-[family-name:var(--font-playfair)] mb-4">Registered Office</h2>
            <p className="font-semibold text-[var(--navy)]">Tripathi Enterprise</p>
            <p>B/154, Sector 23 And 24 Road</p>
            <p>New Delhi, 110042, India</p>
            <p className="mt-3">
              Email: <a href="mailto:doxphillipx@gmail.com" className="text-[var(--gold)] hover:underline">doxphillipx@gmail.com</a>
            </p>
            <p>
              Phone: <a href="tel:+918271544964" className="text-[var(--gold)] hover:underline">+91 82715 44964</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
