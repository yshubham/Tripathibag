"use client";
import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="bg-[var(--navy)] text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-[var(--gold)] text-2xl font-bold font-[family-name:var(--font-playfair)]">
              Tripathi
            </span>
            <span className="text-sm tracking-widest uppercase opacity-80">Enterprise</span>
          </Link>
          <div className="hidden md:flex gap-8">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-[var(--gold)] transition-colors text-sm tracking-wide uppercase">
                {l.label}
              </Link>
            ))}
          </div>
          <button onClick={() => setOpen(!open)} className="md:hidden p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> :
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/10 px-4 pb-4">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="block py-3 hover:text-[var(--gold)] transition-colors text-sm tracking-wide uppercase">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
