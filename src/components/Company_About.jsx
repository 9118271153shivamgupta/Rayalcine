import { motion } from "framer-motion";
import {
  Armchair,
  Settings,
  Layers,
  Users,
  Eye,
  Target,
} from "lucide-react";

const coreHighlights = [
  {
    icon: Armchair,
    title: "Customized Seating Solutions",
  },
  {
    icon: Settings,
    title: "Durable & Long Lasting",
  },
  {
    icon: Layers,
    title: "Ergonomic Design",
  },
  {
    icon: Users,
    title: "Trusted by Leading Clients",
  },
];

const CompanyAbout = () => {
  return (
    <section
      className="py-16 lg:py-24 overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: "var(--site-bg)",
        color: "var(--site-text)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Row: About Text + Red Cinema Hall Image */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <h2 className="font-display italic text-4xl sm:text-5xl font-extrabold tracking-tight">
              About <span className="text-brand-red">Us</span>
            </h2>

            <p
              className="text-base sm:text-lg leading-relaxed"
              style={{ color: "var(--site-muted)" }}
            >
              <strong style={{ color: "var(--site-text)" }}>
                Royal Cine Chairs
              </strong>
              , owned by{" "}
              <strong style={{ color: "var(--site-text)" }}>
                Mr. Nafees Saifi
              </strong>
              , is a trusted manufacturer and supplier of high-quality Cinema
              &amp; Auditorium Seating Solutions. With a strong focus on
              comfort, durability and modern design, we provide seating systems
              that enhance the experience of cinemas, auditoriums, conference
              halls and institutional spaces across India and Nepal.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="relative"
          >
            <div
              className="group rounded-2xl border-2 border-brand-gold/70 p-2.5 shadow-2xl overflow-hidden"
              style={{ backgroundColor: "var(--site-surface)" }}
            >
              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-brand-navy">
                <img
                  src="/about/f_1.png"
                  alt="Royal Cine Chairs Red Cinema Hall"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://placehold.co/900x560/04122b/d4a64a?text=Cinema+Hall+Seating";
                  }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Middle Strip: 4 Core Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border-2 border-brand-gold/50 p-6 sm:p-8 shadow-lg"
          style={{ backgroundColor: "var(--site-surface)" }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y lg:divide-y-0 lg:divide-x divide-brand-gold/30">
            {coreHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col items-center text-center gap-3 pt-4 first:pt-0 lg:pt-0 lg:px-4"
                >
                  <div className="w-14 h-14 rounded-full border-2 border-brand-red bg-brand-red/10 text-brand-red flex items-center justify-center">
                    <Icon size={26} />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold leading-snug max-w-[160px]">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom Row: Blue Hall Image + Vision & Mission */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="order-2 lg:order-1"
          >
            <div
              className="group rounded-2xl border-2 border-brand-gold/70 p-2.5 shadow-2xl overflow-hidden"
              style={{ backgroundColor: "var(--site-surface)" }}
            >
              <div className="aspect-[16/11] rounded-xl overflow-hidden bg-brand-navy">
                <img
                  src="/about/f_1.png"
                  alt="Royal Cine Chairs Blue Auditorium Seating"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://placehold.co/900x620/0a1f44/d4a64a?text=Auditorium+Seating";
                  }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2 space-y-6"
          >
            {/* Our Vision */}
            <div
              className="rounded-2xl border border-brand-gold/40 p-6 shadow-md space-y-3"
              style={{ backgroundColor: "var(--site-surface)" }}
            >
              <div className="inline-flex items-center gap-2.5 bg-brand-red text-white px-4 py-1.5 rounded-full text-sm font-bold shadow">
                <Eye size={18} />
                <span>Our Vision</span>
              </div>
              <p
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: "var(--site-muted)" }}
              >
                To be a leading name in auditorium and cinema seating by
                delivering innovative, comfortable and world-class seating
                solutions.
              </p>
            </div>

            {/* Our Mission */}
            <div
              className="rounded-2xl border border-brand-gold/40 p-6 shadow-md space-y-3"
              style={{ backgroundColor: "var(--site-surface)" }}
            >
              <div className="inline-flex items-center gap-2.5 bg-brand-red text-white px-4 py-1.5 rounded-full text-sm font-bold shadow">
                <Target size={18} />
                <span>Our Mission</span>
              </div>
              <p
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: "var(--site-muted)" }}
              >
                To manufacture and supply premium quality seating with a
                commitment to customer satisfaction, timely delivery and
                long-lasting value.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CompanyAbout;