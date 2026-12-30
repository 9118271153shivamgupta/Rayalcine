import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Award, ChevronRight } from "lucide-react";
import { navLinks, companyContact } from "../data/navLinks";

const seatingRange = [
  "Auditorium Chairs",
  "Cinema Multiplex Chairs",
  "Recliner & Lounge Seating",
  "Home Theater Chairs",
  "Conference Hall Chairs",
  "Steel Fabrication Work",
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t-2 border-brand-gold transition-colors duration-300"
      style={{
        backgroundColor: "var(--nav-bg)",
        color: "var(--nav-text)",
      }}
    >
      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Royal Cine Chairs Logo"
                className="h-12 w-12 object-contain"
              />
              <div className="flex flex-col leading-none">
                <span className="font-display italic font-extrabold text-xl tracking-tight">
                  Royal Cine <span className="text-brand-red">Chairs</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-brand-gold mt-1">
                  Cinema &amp; Auditorium Chairs
                </span>
              </div>
            </Link>

            <p className="text-sm opacity-80 leading-relaxed">
              Your trusted partner for cinema, auditorium, conference hall, and
              institutional seating solutions across India and Nepal.
            </p>

            <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand-gold border border-brand-gold/50 px-3 py-1.5 rounded-full">
              <Award size={14} />
              <span>{companyContact.tagline}</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-brand-gold uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="inline-flex items-center gap-2 text-sm opacity-85 hover:opacity-100 hover:text-brand-red transition-colors"
                  >
                    <ChevronRight size={14} className="text-brand-gold" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Solutions */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-brand-gold uppercase tracking-wider">
              Our Solutions
            </h3>
            <ul className="space-y-2.5">
              {seatingRange.map((item) => (
                <li key={item}>
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 text-sm opacity-85 hover:opacity-100 hover:text-brand-red transition-colors"
                  >
                    <ChevronRight size={14} className="text-brand-gold" />
                    <span>{item}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-brand-gold uppercase tracking-wider">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5 opacity-85">
                <MapPin size={18} className="text-brand-red shrink-0 mt-0.5" />
                <span>
                  Vill Kalounda Near Masjid, Post Dadri Jarcha, Dadri, Gautam
                  Buddha Nagar, Uttar Pradesh - 203207
                </span>
              </li>

              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-brand-red shrink-0" />
                <div className="flex flex-col">
                  <a
                    href={`tel:+91${companyContact.phonePrimary}`}
                    className="opacity-85 hover:text-brand-gold transition-colors"
                  >
                    +91 {companyContact.phonePrimary}
                  </a>
                  <a
                    href={`tel:+91${companyContact.phoneSecondary}`}
                    className="opacity-85 hover:text-brand-gold transition-colors"
                  >
                    +91 {companyContact.phoneSecondary}
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-brand-red shrink-0" />
                <a
                  href={`mailto:${companyContact.email}`}
                  className="opacity-85 hover:text-brand-gold transition-colors break-all"
                >
                  {companyContact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-brand-gold/30 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs opacity-80">
          <p>
            © {currentYear}{" "}
            <span className="font-semibold text-brand-gold">
              Royal Cine Chairs
            </span>
            . All Rights Reserved.
          </p>
          <p>Proprietor: Mr. Nafees Saifi</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;