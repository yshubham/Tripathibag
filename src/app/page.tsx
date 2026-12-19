import Link from "next/link";

const categories = [
  { name: "Travel & Luggage", desc: "Durable suitcases and trolley bags for every journey", icon: "✈️" },
  { name: "Backpacks", desc: "Ergonomic designs for work, school, and adventure", icon: "🎒" },
  { name: "Handbags & Totes", desc: "Elegant everyday companions crafted with care", icon: "👜" },
  { name: "Laptop & Office", desc: "Professional bags that protect your gear in style", icon: "💼" },
  { name: "Duffel & Gym", desc: "Spacious and tough for your active lifestyle", icon: "🏋️" },
  { name: "Wallets & Accessories", desc: "Finishing touches that complete your look", icon: "👛" },
];

const stats = [
  { value: "10+", label: "Years of Experience" },
  { value: "500+", label: "Products" },
  { value: "50K+", label: "Happy Customers" },
  { value: "Pan India", label: "Delivery Network" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[var(--navy)] text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--navy)] via-[var(--navy-light)] to-[var(--navy)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-40">
          <div className="max-w-2xl">
            <p className="text-[var(--gold)] text-sm uppercase tracking-[0.3em] mb-4 font-semibold">Premium Quality Since Establishment</p>
            <h1 className="text-4xl md:text-6xl font-bold font-[family-name:var(--font-playfair)] leading-tight mb-6">
              Bags That Define <br /><span className="text-[var(--gold)]">Your Style</span>
            </h1>
            <p className="text-lg text-gray-300 mb-10 leading-relaxed max-w-lg">
              From executive briefcases to adventure-ready backpacks, Tripathi Enterprise crafts bags that combine durability with timeless elegance.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/products" className="bg-[var(--gold)] hover:bg-[var(--gold-light)] text-white px-8 py-3.5 rounded-md font-semibold transition-all hover:-translate-y-0.5 hover:shadow-lg">
                Explore Collection
              </Link>
              <Link href="/contact" className="border border-white/30 hover:border-[var(--gold)] text-white px-8 py-3.5 rounded-md font-semibold transition-all hover:text-[var(--gold)]">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[var(--cream)] border-y border-[var(--gold)]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-[var(--navy)] font-[family-name:var(--font-playfair)]">{s.value}</div>
                <div className="text-sm text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-[var(--gold)] text-sm uppercase tracking-[0.3em] mb-3 font-semibold">Our Collection</p>
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] text-[var(--navy)]">Bags for Every Occasion</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((c) => (
              <Link href="/products" key={c.name} className="group bg-white border border-gray-100 rounded-xl p-8 hover:shadow-xl hover:border-[var(--gold)]/30 transition-all hover:-translate-y-1">
                <div className="text-4xl mb-4">{c.icon}</div>
                <h3 className="text-xl font-bold text-[var(--navy)] font-[family-name:var(--font-playfair)] mb-2 group-hover:text-[var(--gold)] transition-colors">{c.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{c.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-[var(--cream)] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-[var(--gold)] text-sm uppercase tracking-[0.3em] mb-3 font-semibold">Why Choose Us</p>
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] text-[var(--navy)]">Built on Trust & Quality</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: "Premium Materials", desc: "We source only the finest fabrics, leathers, and hardware to ensure lasting durability.", icon: "🏅" },
              { title: "Crafted with Care", desc: "Every stitch, zip, and buckle is inspected to meet our exacting quality standards.", icon: "✂️" },
              { title: "Customer First", desc: "From selection to after-sales, our team is dedicated to your complete satisfaction.", icon: "🤝" },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-[var(--navy)] font-[family-name:var(--font-playfair)] mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--navy)] text-white py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] mb-6">
            Ready to Find Your <span className="text-[var(--gold)]">Perfect Bag</span>?
          </h2>
          <p className="text-gray-300 mb-8 leading-relaxed">Get in touch with us to explore our complete range or discuss bulk orders.</p>
          <Link href="/contact" className="bg-[var(--gold)] hover:bg-[var(--gold-light)] text-white px-10 py-4 rounded-md font-semibold text-lg transition-all hover:-translate-y-0.5 hover:shadow-lg">
            Contact Us Today
          </Link>
        </div>
      </section>
    </>
  );
}
