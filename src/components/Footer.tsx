import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--navy)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-[var(--gold)] text-xl font-bold font-[family-name:var(--font-playfair)] mb-4">
              Tripathi Enterprise
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Your trusted partner for premium bags and luggage. Quality craftsmanship, timeless design.
            </p>
          </div>
          <div>
            <h4 className="text-[var(--gold)] font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link href="/about" className="text-sm text-gray-300 hover:text-[var(--gold)] transition-colors">About Us</Link>
              <Link href="/products" className="text-sm text-gray-300 hover:text-[var(--gold)] transition-colors">Products</Link>
              <Link href="/contact" className="text-sm text-gray-300 hover:text-[var(--gold)] transition-colors">Contact Us</Link>
              <Link href="/terms" className="text-sm text-gray-300 hover:text-[var(--gold)] transition-colors">Terms & Conditions</Link>
              <Link href="/privacy" className="text-sm text-gray-300 hover:text-[var(--gold)] transition-colors">Privacy Policy</Link>
              <Link href="/refund" className="text-sm text-gray-300 hover:text-[var(--gold)] transition-colors">Refund Policy</Link>
            </div>
          </div>
          <div>
            <h4 className="text-[var(--gold)] font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <div className="text-sm text-gray-300 space-y-2">
              <p>B/154, Sector 23 And 24 Road</p>
              <p>New Delhi, 110042, India</p>
              <p className="pt-2">
                <a href="mailto:doxphillipx@gmail.com" className="hover:text-[var(--gold)] transition-colors">
                  doxphillipx@gmail.com
                </a>
              </p>
              <p>
                <a href="tel:+918271544964" className="hover:text-[var(--gold)] transition-colors">
                  +91 82715 44964
                </a>
              </p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-xs text-gray-400">
          © 2026 Tripathi Enterprise. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
