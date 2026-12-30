import { useMemo, useState } from "react";
import { Search, X, PhoneCall, MessageSquare } from "lucide-react";
import ProductCard from "../components/ProductCard";
import {
  products,
  productCategories,
  productRangeHighlights,
} from "../data/products";
import { companyContact } from "../data/navLinks";
import Hero_Products from "../components/Hero_Products";

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState("50");
  const [hallName, setHallName] = useState("");

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.code.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const openQuoteModal = (item) => {
    setSelectedProduct(item);
    setQuantity("50");
    setHallName("");
  };

  const whatsappUrl = selectedProduct
    ? `https://wa.me/91${companyContact.phonePrimary}?text=${encodeURIComponent(
        `Namaste Royal Cine Chairs, mujhe model ${selectedProduct.code} (${selectedProduct.name}) ka quote chahiye. Approx Qty: ${quantity || "N/A"}, Project/Hall: ${hallName || "N/A"}.`
      )}`
    : "#";

  return (
    <section
    
      className="py-14 lg:py-20 transition-colors duration-300"
      style={{
        backgroundColor: "var(--site-bg)",
        color: "var(--site-text)",
      }}
    >
      <Hero_Products/>/
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-brand-gold/30 pb-6">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">
              Product Catalogue (R 001 – R 016)
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              Cinema &amp; <span className="text-brand-red">Auditorium</span>{" "}
              Seating
            </h1>
            <p
              className="text-sm sm:text-base max-w-2xl"
              style={{ color: "var(--site-muted)" }}
            >
              Custom upholstery, steel riser compatibility, aur bulk project
              manufacturing ke saath models explore karein.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search R 001, Recliner..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-brand-gold/50 text-sm outline-none focus:border-brand-red"
              style={{
                backgroundColor: "var(--site-surface)",
                color: "var(--site-text)",
              }}
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2.5">
          {productCategories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-md text-sm font-semibold border transition-colors cursor-pointer ${
                  active
                    ? "bg-brand-red text-white border-brand-gold"
                    : "border-brand-gold/40 hover:border-brand-gold"
                }`}
                style={
                  active ? undefined : { backgroundColor: "var(--site-surface)" }
                }
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((item) => (
              <ProductCard key={item.id} item={item} onSelect={openQuoteModal} />
            ))}
          </div>
        ) : (
          <div
            className="rounded-xl border border-brand-gold/40 p-10 text-center space-y-3"
            style={{ backgroundColor: "var(--site-surface)" }}
          >
            <p className="font-bold text-lg">Koi model match nahi hua</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="px-5 py-2 rounded-md bg-brand-red text-white text-sm font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Range Strip */}
        <div
          className="rounded-xl border border-brand-gold/40 p-6"
          style={{ backgroundColor: "var(--site-surface)" }}
        >
          <h2 className="text-sm font-bold uppercase tracking-wider text-brand-gold mb-3">
            Complete Range Coverage
          </h2>
          <div className="flex flex-wrap gap-2">
            {productRangeHighlights.map((range) => (
              <span
                key={range}
                className="text-xs font-medium px-3 py-1.5 rounded-full border border-brand-gold/30"
              >
                {range}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Quote Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div
            className="w-full max-w-md rounded-2xl border-2 border-brand-gold p-6 space-y-5 shadow-2xl"
            style={{
              backgroundColor: "var(--site-surface)",
              color: "var(--site-text)",
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-brand-red text-white">
                  {selectedProduct.code}
                </span>
                <h3 className="text-xl font-extrabold mt-2">
                  {selectedProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="p-1.5 rounded-md hover:bg-brand-gold/15 cursor-pointer"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1 text-brand-gold">
                  Approx. Seats Required
                </label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-brand-gold/50 text-sm outline-none"
                  style={{ backgroundColor: "var(--site-bg)" }}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1 text-brand-gold">
                  Cinema / Auditorium / City
                </label>
                <input
                  type="text"
                  value={hallName}
                  onChange={(e) => setHallName(e.target.value)}
                  placeholder="e.g. Multiplex Lucknow"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-brand-gold/50 text-sm outline-none"
                  style={{ backgroundColor: "var(--site-bg)" }}
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-semibold py-2.5 px-4 rounded-lg border-b-2 border-brand-gold text-sm"
              >
                <MessageSquare size={16} />
                <span>WhatsApp Quote</span>
              </a>

              <a
                href={`tel:+91${companyContact.phonePrimary}`}
                className="inline-flex items-center justify-center gap-2 border border-brand-gold text-brand-gold font-semibold py-2.5 px-4 rounded-lg text-sm"
              >
                <PhoneCall size={16} />
                <span>Call Sales</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Products;