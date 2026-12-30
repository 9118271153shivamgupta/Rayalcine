import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Armchair,
  Settings,
  Layers,
  Users,
  Award,
} from "lucide-react";

const highlights = [
  { icon: Armchair, title: "Customized Seating Solutions" },
  { icon: Settings, title: "Durable & Long Lasting" },
  { icon: Layers, title: "Ergonomic Design" },
  { icon: Users, title: "Trusted by Leading Clients" },
];

const Home_About = () => {
  return (
    <section
      className="py-16 lg:py-20 border-b border-brand-gold/25 overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: "var(--site-bg)",
        color: "var(--site-text)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left: About Summary */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <span
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-gold border border-brand-gold/50 px-3.5 py-1 rounded-full"
              style={{ backgroundColor: "var(--site-surface)" }}
            >
              <Award size={14} />
              ISO 9001:2008 Certified
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              About <span className="text-brand-red">Royal Cine Chairs</span>
            </h2>

            <p
              className="text-sm sm:text-base leading-relaxed"
              style={{ color: "var(--site-muted)" }}
            >
              Owned by{" "}
              <strong style={{ color: "var(--site-text)" }}>
                Mr. Nafees Saifi
              </strong>
              , Royal Cine Chairs is a trusted manufacturer and supplier of
              premium Cinema, Auditorium, Conference Hall, and Institutional
              seating solutions across India and Nepal.
            </p>

            <div className="pt-1">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-6 py-3 rounded-md border-b-2 border-brand-gold transition-colors"
              >
                <span>Read More</span>
                <ArrowRight size={17} />
              </Link>
            </div>
          </motion.div>

          {/* Right: 4 Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4 sm:gap-5"
          >
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-brand-gold/40 p-5 sm:p-6 flex flex-col items-start gap-3 shadow-md hover:-translate-y-1 transition-transform"
                  style={{ backgroundColor: "var(--site-surface)" }}
                >
                  <div className="w-11 h-11 rounded-lg bg-brand-red/15 text-brand-red flex items-center justify-center">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold leading-snug">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Home_About;