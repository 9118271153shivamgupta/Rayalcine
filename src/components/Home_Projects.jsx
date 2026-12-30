import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { featuredProjects } from "../data/projects";

const Home_Projects = () => {
  return (
    <section
      className="py-16 lg:py-20 border-b border-brand-gold/25 overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: "var(--site-bg)",
        color: "var(--site-text)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">
              India &amp; Nepal Network
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Our Key <span className="text-brand-red">Work Sites</span>
            </h2>
            <p
              className="text-sm sm:text-base"
              style={{ color: "var(--site-muted)" }}
            >
              Multiplexes, auditoriums, universities aur hospitals mein safal
              installations.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-6 py-3 rounded-md border-b-2 border-brand-gold transition-colors shrink-0"
          >
            <span>Explore All Projects</span>
            <ArrowRight size={17} />
          </Link>
        </motion.div>

        {/* 4 Featured Project Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group rounded-xl overflow-hidden border border-brand-gold/40 shadow-lg hover:-translate-y-1 transition-transform"
              style={{ backgroundColor: "var(--site-surface)" }}
            >
              <div className="aspect-[4/3] bg-brand-navy overflow-hidden relative">
                <img
                  src={project.image}
                  alt={`${project.location} - ${project.title}`}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = project.fallbackImage;
                  }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute top-3 left-3 bg-brand-red text-white text-[11px] font-bold px-2.5 py-1 rounded border border-brand-gold/70">
                  {project.category}
                </span>
              </div>

              <div className="p-4 space-y-1.5">
                <div className="flex items-center gap-1.5 text-brand-gold text-xs font-semibold">
                  <MapPin size={14} />
                  <span>{project.location}</span>
                </div>
                <h3 className="font-bold text-base leading-snug">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home_Projects;