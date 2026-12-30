import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, PhoneCall } from "lucide-react";
import {
  expertiseShowcase,
  fabricationScopes,
  expertiseHighlights,
  chairInstallationSteps,
} from "../data/expertise";
import { companyContact } from "../data/navLinks";
import Hero from '../components/Hero'
import Hero_Expertise from "../components/Hero_Expertise";

const Our_Experties = () => {
  return (
    <>
    <Hero_Expertise/>
    <section
      className="py-14 lg:py-20 overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: "var(--site-bg)",
        color: "var(--site-text)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Back Link + Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-4 border-b border-brand-gold/30 pb-8"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-gold hover:underline"
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </Link>

          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">
            Engineering &amp; Installation Experts
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Our <span className="text-brand-red">Expertise</span> — Seating
            &amp; Steel Work
          </h1>
          <p
            className="text-base max-w-3xl leading-relaxed"
            style={{ color: "var(--site-muted)" }}
          >
            Royal Cine Chairs auditoriums, multiplexes, aur institutional halls
            ke liye chair installation aur structural steel fabrication dono
            end-to-end deliver karta hai.
          </p>
        </motion.div>

        {/* Side-by-Side Animated Showcase (Chair + Steel) */}
        <div className="space-y-24">
          {expertiseShowcase.map((item) => {
            const isImageLeft = item.imagePosition === "left";

            return (
              <div
                key={item.id}
                className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center"
              >
                {/* Image Side */}
                <motion.div
                  initial={{ opacity: 0, x: isImageLeft ? -60 : 60, scale: 0.96 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7 }}
                  className={`relative ${isImageLeft ? "lg:order-1" : "lg:order-2"}`}
                >
                  <div
                    className="group rounded-2xl border-2 border-brand-gold/70 p-2.5 shadow-2xl overflow-hidden"
                    style={{ backgroundColor: "var(--site-surface)" }}
                  >
                    <div className="aspect-[4/3] rounded-xl overflow-hidden bg-brand-navy">
                      <img
                        src={item.image}
                        alt={`${item.title} ${item.titleAccent}`}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = item.fallbackImage;
                        }}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Text Side */}
                <motion.div
                  initial={{ opacity: 0, x: isImageLeft ? 60 : -60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className={`space-y-5 ${isImageLeft ? "lg:order-2" : "lg:order-1"}`}
                >
                  <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-gold border border-brand-gold/50 px-3.5 py-1 rounded-full">
                    {item.badge}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                    {item.title}{" "}
                    <span className="text-brand-red">{item.titleAccent}</span>
                  </h2>
                  <p
                    className="text-sm sm:text-base leading-relaxed"
                    style={{ color: "var(--site-muted)" }}
                  >
                    {item.description}
                  </p>
                  <ul className="space-y-2.5">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-center gap-2.5 text-sm font-medium">
                        <CheckCircle2
                          size={18}
                          className="text-brand-red shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Chair Installation Checklist */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-brand-gold/40 p-6 sm:p-8 space-y-5"
          style={{ backgroundColor: "var(--site-surface)" }}
        >
          <h2 className="text-2xl font-extrabold">
            Cinema Chair <span className="text-brand-red">Installation</span>{" "}
            Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {chairInstallationSteps.map((step, index) => (
              <div
                key={step}
                className="p-4 rounded-xl border border-brand-gold/30 space-y-2"
                style={{ backgroundColor: "var(--site-bg)" }}
              >
                <span className="text-xs font-extrabold text-brand-gold">
                  0{index + 1}
                </span>
                <p className="text-sm font-medium leading-snug">{step}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Full Steel Fabrication Scope */}
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Our Fabrication Scope
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fabricationScopes.map((scope, idx) => {
              const Icon = scope.icon;
              return (
                <motion.div
                  key={scope.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="rounded-xl border border-brand-gold/40 p-6 space-y-3 shadow-md hover:-translate-y-1 transition-transform"
                  style={{ backgroundColor: "var(--site-surface)" }}
                >
                  <div className="w-11 h-11 rounded-lg bg-brand-red text-white flex items-center justify-center">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold">{scope.title}</h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--site-muted)" }}
                  >
                    {scope.details}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Highlights Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {expertiseHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 p-4 rounded-xl border border-brand-gold/30"
                style={{ backgroundColor: "var(--site-surface)" }}
              >
                <Icon size={20} className="text-brand-gold shrink-0" />
                <span className="text-sm font-semibold">{item.label}</span>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div
          className="rounded-2xl border-2 border-brand-gold/70 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
          style={{ backgroundColor: "var(--site-surface)" }}
        >
          <div className="space-y-1.5">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-gold">
              <CheckCircle2 size={15} />
              Custom Hall &amp; Riser Drawings Ready?
            </p>
            <h3 className="text-2xl font-extrabold">
              Plan Your Seating &amp; Steel Fabrication Project
            </h3>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:+91${companyContact.phonePrimary}`}
              className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-semibold px-6 py-3 rounded-md border-b-2 border-brand-gold text-sm"
            >
              <PhoneCall size={17} />
              <span>Call {companyContact.phonePrimary}</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center border border-brand-gold text-brand-gold font-semibold px-6 py-3 rounded-md text-sm hover:bg-brand-gold/15"
            >
              Send Inquiry
            </Link>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default Our_Experties;