import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Globe,
  MessageCircle,
  Pause,
  Phone,
  Play,
  ShieldCheck,
} from "lucide-react";
import { heroSlides } from "../data/heroSlides";
import { companyContact } from "../data/navLinks";

const heroStats = [
  { icon: Award, label: "ISO 9001:2008", sub: "Certified Quality" },
  { icon: Globe, label: "India & Nepal", sub: "Trusted Installations" },
  { icon: ShieldCheck, label: "₹2 Crore", sub: "Approx. Turnover" },
];

const SLIDE_INTERVAL_MS = 5000;

const Hero = () => {
  const slides = heroSlides.length > 0 ? heroSlides : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [brokenIds, setBrokenIds] = useState({});

  const cleanPhone = String(companyContact.phonePrimary || "9911233912").replace(
    /\D/g,
    ""
  );
  const whatsappUrl = `https://wa.me/91${cleanPhone}?text=${encodeURIComponent(
    "Namaste Royal Cine Chairs, mujhe cinema/auditorium seating aur steel fabrication ke baare mein jaankari chahiye."
  )}`;

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [slides.length, isPaused]);

  if (slides.length === 0) return null;

  const currentSlide = slides[activeIndex % slides.length];

  const goToSlide = (index) => {
    setActiveIndex((index + slides.length) % slides.length);
  };

  return (
    <>
      <section
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative min-h-[540px] lg:min-h-[660px] flex items-center overflow-hidden border-b-2 border-brand-gold/50 transition-colors duration-300"
        style={{ color: "var(--site-text)" }}
      >
        {/* Sliding Background Banners */}
        <div className="absolute inset-0 z-0">
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex % slides.length;
            const imgSrc = brokenIds[slide.id] ? slide.fallback : slide.image;

            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-all duration-1000 ease-out ${
                  isActive
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-105 pointer-events-none"
                }`}
              >
                <img
                  src={imgSrc}
                  alt={slide.alt}
                  onError={() =>
                    setBrokenIds((prev) => ({ ...prev, [slide.id]: true }))
                  }
                  className="w-full h-full object-cover object-center"
                />
              </div>
            );
          })}

          {/* Theme-aware Readability Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, color-mix(in srgb, var(--site-bg) 92%, transparent) 0%, color-mix(in srgb, var(--site-bg) 72%, transparent) 55%, color-mix(in srgb, var(--site-bg) 35%, transparent) 100%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25 pointer-events-none" />
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl space-y-6">
            <span
              className="inline-flex items-center gap-2 border border-brand-gold/70 text-brand-gold text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full backdrop-blur-sm"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--site-surface) 82%, transparent)",
              }}
            >
              {currentSlide.badge}
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight drop-shadow-sm">
              Premium{" "}
              <span className="text-brand-red">{currentSlide.highlight}</span>{" "}
              Seating Solutions
            </h1>

            <p
              className="text-base sm:text-lg max-w-xl leading-relaxed"
              style={{ color: "var(--site-muted)" }}
            >
              {currentSlide.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-semibold px-7 py-3.5 rounded-md border-b-2 border-brand-gold transition-colors shadow-lg"
              >
                <span>Explore Catalogue</span>
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-brand-gold border border-brand-gold font-semibold px-7 py-3.5 rounded-md backdrop-blur-sm transition-colors hover:bg-brand-gold/15"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--site-surface) 60%, transparent)",
                }}
              >
                Contact Sales
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-brand-gold/30">
              {heroStats.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3">
                    <div
                      className="p-2.5 rounded-lg border border-brand-gold/40 text-brand-gold backdrop-blur-sm"
                      style={{
                        backgroundColor:
                          "color-mix(in srgb, var(--site-surface) 80%, transparent)",
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold">{item.label}</p>
                      <p
                        className="text-xs"
                        style={{ color: "var(--site-muted)" }}
                      >
                        {item.sub}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Slider Controls */}
        {slides.length > 1 && (
          <div className="absolute bottom-5 right-4 sm:right-8 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              aria-label="Previous banner"
              className="p-2 rounded-full border border-brand-gold/60 text-brand-gold backdrop-blur-sm hover:bg-brand-gold/20 transition-colors cursor-pointer"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--site-surface) 75%, transparent)",
              }}
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-1.5 px-2">
              {slides.map((slide, idx) => {
                const active = idx === activeIndex % slides.length;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`Banner ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      active
                        ? "w-7 bg-brand-red border border-brand-gold"
                        : "w-2.5 bg-brand-gold/50 hover:bg-brand-gold"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              aria-label="Next banner"
              className="p-2 rounded-full border border-brand-gold/60 text-brand-gold backdrop-blur-sm hover:bg-brand-gold/20 transition-colors cursor-pointer"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--site-surface) 75%, transparent)",
              }}
            >
              <ChevronRight size={18} />
            </button>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
              className="p-2 rounded-full border border-brand-gold/60 text-brand-gold backdrop-blur-sm hover:bg-brand-gold/20 transition-colors cursor-pointer"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--site-surface) 75%, transparent)",
              }}
            >
              {isPaused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          </div>
        )}
      </section>

      {/* Fixed Side Floating WhatsApp & Phone Bar (Visible on all views) */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col shadow-2xl rounded-l-xl overflow-hidden border-y-2 border-l-2 border-brand-gold/80">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 bg-[#25D366] hover:bg-[#1ebe57] text-white transition-colors"
        >
          <MessageCircle size={22} />
        </a>

        <a
          href={`tel:+91${cleanPhone}`}
          aria-label={`Call ${cleanPhone}`}
          title={`Call +91 ${cleanPhone}`}
          className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 bg-[#0284c7] hover:bg-[#0369a1] text-white border-t border-white/25 transition-colors"
        >
          <Phone size={21} />
        </a>
      </div>
    </>
  );
};

export default Hero;