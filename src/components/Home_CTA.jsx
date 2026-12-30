import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PhoneCall, MessageSquare, CheckCircle2 } from "lucide-react";
import { companyContact } from "../data/navLinks";

const Home_CTA = () => {
  return (
    <section
      className="py-16 lg:py-20 transition-colors duration-300"
      style={{
        backgroundColor: "var(--site-bg)",
        color: "var(--site-text)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border-2 border-brand-gold/70 p-8 sm:p-12 shadow-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          style={{ backgroundColor: "var(--site-surface)" }}
        >
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-gold">
              <CheckCircle2 size={15} />
              Custom Layouts • Bulk Supply • On-Site Installation
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
              Planning a New{" "}
              <span className="text-brand-red">Cinema or Auditorium?</span>
            </h2>
            <p
              className="text-sm sm:text-base"
              style={{ color: "var(--site-muted)" }}
            >
              Get factory-direct quotes, chair samples, aur steel riser
              consultation across India &amp; Nepal.
            </p>
          </div>

          <div className="flex flex-wrap gap-3.5 shrink-0">
            <a
              href={`tel:+91${companyContact.phonePrimary}`}
              className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-semibold px-6 py-3.5 rounded-md border-b-2 border-brand-gold transition-colors text-sm"
            >
              <PhoneCall size={18} />
              <span>Call {companyContact.phonePrimary}</span>
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-brand-gold text-brand-gold hover:bg-brand-gold/15 font-semibold px-6 py-3.5 rounded-md transition-colors text-sm"
            >
              <MessageSquare size={18} />
              <span>Send Inquiry</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home_CTA;