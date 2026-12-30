import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Building2, Globe, Search } from "lucide-react";
import { featuredProjects, otherProjects } from "../data/projects";

const regionTabs = ["All", "India", "Nepal"];

const CompanyProjects = () => {
  const [activeRegion, setActiveRegion] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredOtherProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return otherProjects.filter((site) => {
      const matchesRegion =
        activeRegion === "All" || site.region === activeRegion;
      const matchesQuery =
        !q ||
        site.name.toLowerCase().includes(q) ||
        site.location.toLowerCase().includes(q);
      return matchesRegion && matchesQuery;
    });
  }, [activeRegion, searchQuery]);

  return (
    <section
      className="py-16 lg:py-24 overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: "var(--site-bg)",
        color: "var(--site-text)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Featured Work Sites Grid */}
        <div className="space-y-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">
              Featured Installations
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Our Key <span className="text-brand-red">Work Sites</span>
            </h2>
            <p
              className="text-sm sm:text-base"
              style={{ color: "var(--site-muted)" }}
            >
              Trusted seating partner for cinemas, auditoriums, universities,
              hospitals &amp; institutional spaces across India and Nepal.
            </p>
          </div>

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

        {/* Other Prestigious Work Sites */}
        <div
          className="rounded-2xl border-2 border-brand-gold/50 p-6 sm:p-8 space-y-6 shadow-lg"
          style={{ backgroundColor: "var(--site-surface)" }}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-brand-gold/25 pb-5">
            <div className="space-y-1.5">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-gold">
                <Globe size={15} />
                India &amp; Nepal Network
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Other Prestigious{" "}
                <span className="text-brand-red">Work Sites</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Region Filter Tabs */}
              <div className="flex gap-1.5">
                {regionTabs.map((tab) => {
                  const active = activeRegion === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveRegion(tab)}
                      className={`px-3.5 py-1.5 rounded-md text-xs font-bold border transition-colors cursor-pointer ${
                        active
                          ? "bg-brand-red text-white border-brand-gold"
                          : "border-brand-gold/40 hover:border-brand-gold"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-56">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gold"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search city or hall..."
                  className="w-full pl-9 pr-3 py-1.5 rounded-md border border-brand-gold/40 text-xs outline-none focus:border-brand-red"
                  style={{
                    backgroundColor: "var(--site-bg)",
                    color: "var(--site-text)",
                  }}
                />
              </div>
            </div>
          </div>

          {filteredOtherProjects.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredOtherProjects.map((site) => (
                <div
                  key={`${site.name}-${site.location}`}
                  className="flex items-start gap-3 p-4 rounded-xl border border-brand-gold/25 hover:border-brand-gold/70 transition-colors"
                  style={{ backgroundColor: "var(--site-bg)" }}
                >
                  <div className="p-2 rounded-lg bg-brand-red/15 text-brand-red shrink-0">
                    <Building2 size={18} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm leading-snug">
                      {site.name}
                    </h3>
                    <p
                      className="text-xs mt-1 flex items-center gap-1"
                      style={{ color: "var(--site-muted)" }}
                    >
                      <MapPin size={12} className="text-brand-gold shrink-0" />
                      <span>
                        {site.location} ({site.region})
                      </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p
              className="text-center text-sm py-8"
              style={{ color: "var(--site-muted)" }}
            >
              Is search ke liye koi work site nahi mila.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default CompanyProjects;