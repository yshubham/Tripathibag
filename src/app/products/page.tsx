import Link from "next/link";

const products = [
  { name: "Executive Laptop Bag", category: "Office", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=400&fit=crop" },
  { name: "Classic Leather Briefcase", category: "Office", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=400&fit=crop" },
  { name: "Travel Trolley Suitcase", category: "Travel", img: "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=600&h=400&fit=crop" },
  { name: "Adventure Backpack", category: "Backpack", img: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&h=400&fit=crop" },
  { name: "Canvas Tote Bag", category: "Handbag", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=400&fit=crop" },
  { name: "Gym Duffel Bag", category: "Duffel", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=400&fit=crop&q=80" },
  { name: "Urban Day Pack", category: "Backpack", img: "https://images.unsplash.com/photo-1581605405669-fcdf81165b82?w=600&h=400&fit=crop" },
  { name: "Premium Wallet Set", category: "Accessories", img: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=400&fit=crop" },
  { name: "Weekend Travel Bag", category: "Travel", img: "https://images.unsplash.com/photo-1473188588951-955f20e35709?w=600&h=400&fit=crop" },
];

export default function Products() {
  return (
    <>
      <section className="bg-[var(--navy)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[var(--gold)] text-sm uppercase tracking-[0.3em] mb-3 font-semibold">Our Collection</p>
          <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)]">Products</h1>
        </div>
      </section>
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((p, i) => (
              <div key={i} className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="aspect-[3/2] bg-gray-100 overflow-hidden">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <span className="text-xs uppercase tracking-wider text-[var(--gold)] font-semibold">{p.category}</span>
                  <h3 className="text-lg font-bold text-[var(--navy)] font-[family-name:var(--font-playfair)] mt-1">{p.name}</h3>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-16">
            <p className="text-gray-500 mb-6">Interested in our products? Contact us for catalog and pricing.</p>
            <Link href="/contact" className="bg-[var(--gold)] hover:bg-[var(--gold-light)] text-white px-8 py-3.5 rounded-md font-semibold transition-all hover:-translate-y-0.5">
              Request Catalog
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
