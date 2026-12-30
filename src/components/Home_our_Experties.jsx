import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { expertiseShowcase } from "../data/expertise";

const Home_our_Experties = () => {
  return (
    <section
      className="py-16 lg:py-24 border-b border-brand-gold/25 overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: "var(--site-bg)",
        color: "var(--site-text)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">
              Our Expertise
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Complete <span className="text-brand-red">Seating &amp; Steel</span>{" "}
              Solutions
            </h2>
            <p
              className="text-sm sm:text-base leading-relaxed"
              style={{ color: "var(--site-muted)" }}
            >
              Cinema chair installation se lekar heavy-duty steel fabrication
              tak — sab kuch ek hi trusted team ke saath.
            </p>
          </div>

          <Link
            to="/our-expertise"
            className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-6 py-3 rounded-md border-b-2 border-brand-gold transition-colors shrink-0"
          >
            <span>Read More</span>
            <ArrowRight size={17} />
          </Link>
        </motion.div>

        {/* Alternating Animated Showcase Blocks */}
        <div className="space-y-20 lg:space-y-24">
          {expertiseShowcase.map((item) => {
            const isImageLeft = item.imagePosition === "left";

            return (
              <div
                key={item.id}
                className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center"
              >
                {/* Animated Image Side */}
                <motion.div
                  initial={{ opacity: 0, x: isImageLeft ? -60 : 60, scale: 0.96 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className={`relative ${isImageLeft ? "lg:order-1" : "lg:order-2"}`}
                >
                  <div
                    className="group rounded-2xl border-2 border-brand-gold/60 p-2.5 shadow-2xl overflow-hidden"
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
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                    </div>
                  </div>

                  {/* Floating Badge Animation */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className={`absolute -bottom-4 ${
                      isImageLeft ? "right-4" : "left-4"
                    } bg-brand-red text-white px-4 py-2 rounded-lg border-2 border-brand-gold shadow-xl`}
                  >
                    <p className="text-[10px] uppercase tracking-widest opacity-90">
                      {item.stats.label}
                    </p>
                    <p className="text-sm font-extrabold">{item.stats.value}</p>
                  </motion.div>
                </motion.div>

                {/* Animated Text Side */}
                <motion.div
                  initial={{ opacity: 0, x: isImageLeft ? 60 : -60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                  className={`space-y-5 ${isImageLeft ? "lg:order-2" : "lg:order-1"}`}
                >
                  <span
                    className="inline-block text-xs font-bold uppercase tracking-widest text-brand-gold border border-brand-gold/50 px-3.5 py-1 rounded-full"
                    style={{ backgroundColor: "var(--site-surface)" }}
                  >
                    {item.badge}
                  </span>

                  <h3 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                    {item.title}{" "}
                    <span className="text-brand-red">{item.titleAccent}</span>
                  </h3>

                  <p
                    className="text-sm sm:text-base leading-relaxed"
                    style={{ color: "var(--site-muted)" }}
                  >
                    {item.description}
                  </p>

                  <ul className="space-y-2.5 pt-1">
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

                  <div className="pt-2">
                    <Link
                      to="/our-expertise"
                      className="inline-flex items-center gap-2 text-brand-gold font-semibold text-sm hover:underline group"
                    >
                      <span>View Full Details</span>
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Home_our_Experties;



