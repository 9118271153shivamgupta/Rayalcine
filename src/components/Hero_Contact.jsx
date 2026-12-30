import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Phone, Mail, MapPin } from "lucide-react";
import { companyContact } from "../data/navLinks";

const CONTACT_BANNER_IMAGE = "/hero.png";
const CONTACT_BANNER_FALLBACK =
  "https://placehold.co/1600x520/04122b/d4a64a?text=Royal+Cine+Chairs+%7C+Contact+Us";

const Hero_Contact = () => {
  const [imgBroken, setImgBroken] = useState(false);

  const highlights = [
    {
      icon: Phone,
      text: `+91 ${companyContact.phonePrimary}`,
      href: `tel:+91${companyContact.phonePrimary}`,
    },
    {
      icon: Mail,
      text: companyContact.email,
      href: `mailto:${companyContact.email}`,
    },
    {
      icon: MapPin,
      text: "Dadri, UP (203207)",
      href: null,
    },
  ];

  return (
    <section
      className="relative min-h-[280px] sm:min-h-[320px] lg:min-h-[360px] flex items-center overflow-hidden border-b-2 border-brand-gold/60 transition-colors duration-300"
      style={{ color: "var(--site-text)" }}
    >
      {/* Slim Background Banner */}
      <div className="absolute inset-0 z-0">
        <img
          src={imgBroken ? CONTACT_BANNER_FALLBACK : CONTACT_BANNER_IMAGE}
          alt="Royal Cine Chairs Contact Us Banner"
          onError={() => setImgBroken(true)}
          className="w-full h-full object-cover object-center scale-105"
        />

        {/* Theme-aware Gradient Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, color-mix(in srgb, var(--site-bg) 94%, transparent) 0%, color-mix(in srgb, var(--site-bg) 76%, transparent) 55%, color-mix(in srgb, var(--site-bg) 45%, transparent) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="space-y-5">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-gold"
          >
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight size={14} className="opacity-70" />
            <span className="opacity-90">Contact Us</span>
          </nav>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Contact <span className="text-brand-red">Us</span>
          </h1>

          {/* Compact Contact Pills directly below heading */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            {highlights.map((item) => {
              const Icon = item.icon;
              const pillClass =
                "inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-brand-gold/50 text-xs sm:text-sm font-semibold backdrop-blur-sm transition-colors hover:border-brand-gold";
              const pillStyle = {
                backgroundColor:
                  "color-mix(in srgb, var(--site-surface) 82%, transparent)",
              };

              if (item.href) {
                return (
                  <a
                    key={item.text}
                    href={item.href}
                    className={pillClass}
                    style={pillStyle}
                  >
                    <Icon size={16} className="text-brand-gold shrink-0" />
                    <span>{item.text}</span>
                  </a>
                );
              }

              return (
                <div key={item.text} className={pillClass} style={pillStyle}>
                  <Icon size={16} className="text-brand-gold shrink-0" />
                  <span>{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero_Contact;