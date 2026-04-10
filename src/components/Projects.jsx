import { useState } from "react";

const categories = [
  { label: "All", id: "all" },
  { label: "Website", id: "web" },
  { label: "Branding", id: "brand" },
  { label: "Marketing", id: "marketing" },
];

const projects = [
  {
    title: "TechFlow Dashboard",
    subtitle: "Web Application untuk startup fintech",
    category: "web",
    color: "from-blue-500/30 to-purple-600/40",
  },
  {
    title: "Kopi Nusantara",
    subtitle: "Brand identity untuk coffee shop lokal",
    category: "brand",
    color: "from-amber-500/30 to-orange-600/40",
  },
  {
    title: "GreenLife Campaign",
    subtitle: "Social media campaign untuk brand sustainable",
    category: "marketing",
    color: "from-green-500/30 to-emerald-600/40",
  },
  {
    title: "Fashion Forward",
    subtitle: "E-commerce website untuk fashion brand",
    category: "web",
    color: "from-pink-500/30 to-rose-600/40",
  },
  {
    title: "Urban Studio",
    subtitle: "Complete brand overhaul untuk photography studio",
    category: "brand",
    color: "from-slate-500/30 to-gray-600/40",
  },
  {
    title: "FitLife App",
    subtitle: "Digital marketing untuk fitness application",
    category: "marketing",
    color: "from-cyan-500/30 to-teal-600/40",
  },
];

function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [hoveredProject, setHoveredProject] = useState(null);

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="bg-[#060606] text-white relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand/10 rounded-full blur-3xl opacity-50" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:px-10">
        {/* Header */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-accent mb-4">
              Portfolio
            </p>
            <h2 className="text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] uppercase">
              <span className="block">Our Best</span>
              <span className="block text-gradient">Projects</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-white/70 font-body">
            Lihat karya-karya terbaik kami. Setiap proyek dikerjakan dengan
            passion dan dedikasi tinggi untuk hasil yang maksimal.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mt-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm uppercase tracking-wide transition-all duration-300 ${
                activeCategory === category.id
                  ? "border-accent bg-accent text-black"
                  : "border-white/30 text-white hover:border-accent hover:text-accent"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full transition-colors ${
                  activeCategory === category.id ? "bg-brand" : "bg-white/40"
                }`}
              />
              {category.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <article
              key={project.title}
              className={`group relative flex min-h-[240px] flex-col justify-end rounded-2xl border border-white/10 bg-gradient-to-b ${project.color} p-6 text-left overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:border-accent/50`}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Hover overlay */}
              <div
                className={`absolute inset-0 bg-brand/80 transition-opacity duration-300 ${
                  hoveredProject === index ? "opacity-100" : "opacity-0"
                }`}
              />

              {/* Content */}
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-xs uppercase tracking-wider mb-4">
                  {categories.find((c) => c.id === project.category)?.label}
                </span>
                <h3 className="text-xl font-bold text-white uppercase tracking-wide">
                  {project.title}
                </h3>
                <p className="text-sm text-white/80 font-body mt-2">
                  {project.subtitle}
                </p>

                {/* View button on hover */}
                <div
                  className={`mt-4 transition-all duration-300 ${
                    hoveredProject === index
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                  }`}
                >
                  <span className="inline-flex items-center gap-2 text-accent text-sm font-bold uppercase tracking-wide">
                    View Project
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </article>
          ))}

          {/* CTA Card */}
          <div className="flex min-h-[240px] flex-col justify-between rounded-2xl bg-gradient-to-b from-accent/20 to-accent/5 border border-accent/30 p-6">
            <div>
              <p className="text-3xl font-bold text-accent uppercase tracking-wide">
                Start
              </p>
              <p className="text-3xl font-bold text-accent uppercase tracking-wide">
                Your
              </p>
              <p className="text-3xl font-bold text-accent uppercase tracking-wide">
                Project
              </p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm text-white/70 font-body">
                Let's create something amazing together
              </p>
              <a
                href="#contact"
                className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-brand hover:bg-white transition-colors group"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-6 w-6 group-hover:rotate-45 transition-transform"
                >
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
