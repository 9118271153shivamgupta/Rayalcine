import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  User,
  Send,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import { companyContact } from "../data/navLinks";

const serviceSteps = [
  "Consultation & Planning",
  "Custom Design",
  "Manufacturing & Supply",
  "Installation & Support",
  "Long-Term Durability",
];

const CompanyContacts = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    requirement: "Cinema / Multiplex Chairs",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Namaste Royal Cine Chairs,%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*City/Hall:* ${formData.city}%0A*Requirement:* ${formData.requirement}%0A*Message:* ${formData.message || "N/A"}`;
    window.open(
      `https://wa.me/91${companyContact.phonePrimary}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSubmitted(true);
  };

  return (
    <section
      className="py-16 lg:py-24 overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: "var(--site-bg)",
        color: "var(--site-text)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {/* Left: Contact Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">
                Get In Touch
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Let&apos;s Build Your Next{" "}
                <span className="text-brand-red">Seating Space</span>
              </h2>
              <p
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: "var(--site-muted)" }}
              >
                From concept to installation, Royal Cine Chairs delivers
                end-to-end seating solutions for cinemas, auditoriums,
                universities, hospitals, and institutional spaces.
              </p>
            </div>

            {/* Process Pills */}
            <div className="flex flex-wrap gap-2">
              {serviceSteps.map((step) => (
                <span
                  key={step}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border border-brand-gold/40"
                  style={{ backgroundColor: "var(--site-surface)" }}
                >
                  <CheckCircle2 size={13} className="text-brand-red" />
                  <span>{step}</span>
                </span>
              ))}
            </div>

            {/* Info List */}
            <div
              className="rounded-2xl border-2 border-brand-gold/50 p-6 space-y-5 shadow-lg"
              style={{ backgroundColor: "var(--site-surface)" }}
            >
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-brand-red/15 text-brand-red shrink-0">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-brand-gold font-bold">
                    Proprietor
                  </p>
                  <p className="font-bold text-base">NAFEES SAIFI</p>
                  <p className="text-xs" style={{ color: "var(--site-muted)" }}>
                    Trade Name: ROYAL CINE CHAIRS
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-brand-red/15 text-brand-red shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-brand-gold font-bold">
                    Address
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--site-muted)" }}
                  >
                    Vill Kalounda Near Masjid, Post Dadri Jarcha, Dadri,
                    District: Gautam Buddha Nagar, Uttar Pradesh – 203207
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-brand-red/15 text-brand-red shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-brand-gold font-bold">
                    Phone
                  </p>
                  <div className="flex flex-col sm:flex-row sm:gap-4 text-sm font-semibold">
                    <a
                      href={`tel:+91${companyContact.phonePrimary}`}
                      className="hover:text-brand-gold transition-colors"
                    >
                      +91 {companyContact.phonePrimary}
                    </a>
                    <a
                      href={`tel:+91${companyContact.phoneSecondary}`}
                      className="hover:text-brand-gold transition-colors"
                    >
                      +91 {companyContact.phoneSecondary}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-brand-red/15 text-brand-red shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-brand-gold font-bold">
                    Email
                  </p>
                  <a
                    href={`mailto:${companyContact.email}`}
                    className="text-sm font-semibold hover:text-brand-gold transition-colors break-all"
                  >
                    {companyContact.email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border-2 border-brand-gold/60 p-6 sm:p-8 shadow-xl space-y-6"
            style={{ backgroundColor: "var(--site-surface)" }}
          >
            <div className="space-y-1">
              <h3 className="text-2xl font-extrabold flex items-center gap-2">
                <MessageSquare size={22} className="text-brand-red" />
                <span>Send an Inquiry</span>
              </h3>
              <p className="text-sm" style={{ color: "var(--site-muted)" }}>
                Details bharein — seedha WhatsApp par sales team se connect
                honge.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-gold mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-brand-gold/40 text-sm outline-none focus:border-brand-red"
                    style={{
                      backgroundColor: "var(--site-bg)",
                      color: "var(--site-text)",
                    }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-gold mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-brand-gold/40 text-sm outline-none focus:border-brand-red"
                    style={{
                      backgroundColor: "var(--site-bg)",
                      color: "var(--site-text)",
                    }}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-gold mb-1.5">
                    City / Hall Name *
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Lucknow, Wave Cinema"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-brand-gold/40 text-sm outline-none focus:border-brand-red"
                    style={{
                      backgroundColor: "var(--site-bg)",
                      color: "var(--site-text)",
                    }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-gold mb-1.5">
                    Requirement
                  </label>
                  <select
                    name="requirement"
                    value={formData.requirement}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-brand-gold/40 text-sm outline-none focus:border-brand-red"
                    style={{
                      backgroundColor: "var(--site-bg)",
                      color: "var(--site-text)",
                    }}
                  >
                    <option>Cinema / Multiplex Chairs</option>
                    <option>Auditorium Chairs</option>
                    <option>Recliner &amp; Lounge Seating</option>
                    <option>Home Theater Chairs</option>
                    <option>Conference Hall Chairs</option>
                    <option>Steel Fabrication Work</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-gold mb-1.5">
                  Message / Approx. Quantity
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Approx. seats, hall size, or custom requirement..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-brand-gold/40 text-sm outline-none focus:border-brand-red resize-none"
                  style={{
                    backgroundColor: "var(--site-bg)",
                    color: "var(--site-text)",
                  }}
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-semibold py-3 px-6 rounded-lg border-b-2 border-brand-gold transition-colors cursor-pointer"
              >
                <Send size={17} />
                <span>Send Inquiry on WhatsApp</span>
              </button>

              {submitted && (
                <p className="text-xs text-center text-brand-gold font-semibold">
                  WhatsApp window open ho gaya hai — agar na khule toh seedha +91{" "}
                  {companyContact.phonePrimary} par call karein.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CompanyContacts;