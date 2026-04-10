import { useState } from "react";

const categories = [
  { label: "All", id: "all" },
  { label: "Development", id: "dev" },
  { label: "Design", id: "design" },
  { label: "Marketing", id: "marketing" },
];

const services = [
  {
    title: "Web Development",
    description: "Website modern dan responsif dengan teknologi terkini.",
    icon: "💻",
    category: "dev",
  },
  {
    title: "Mobile App",
    description: "Aplikasi mobile untuk iOS dan Android.",
    icon: "📱",
    category: "dev",
  },
  {
    title: "UI/UX Design",
    description: "Desain interface yang intuitif dan user-friendly.",
    icon: "🎨",
    category: "design",
  },
  {
    title: "Brand Identity",
    description: "Logo, brand guidelines, dan visual identity.",
    icon: "✨",
    category: "design",
  },
  {
    title: "Social Media",
    description: "Manajemen dan strategi social media marketing.",
    icon: "📣",
    category: "marketing",
  },
  {
    title: "Content Creation",
    description: "Konten kreatif untuk berbagai platform digital.",
    icon: "📝",
    category: "marketing",
  },
  {
    title: "SEO Optimization",
    description: "Optimasi website untuk mesin pencari.",
    icon: "🔍",
    category: "marketing",
  },
  {
    title: "Digital Ads",
    description: "Kampanye iklan digital yang efektif.",
    icon: "📈",
    category: "marketing",
  },
];

function Services() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <section
      id="services"
      className="bg-white text-black relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:px-10">
        {/* Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.4em] text-brand mb-4">
              What We Offer
            </p>
            <h2 className="text-[clamp(2rem,6vw,4rem)] leading-[0.95] uppercase">
              <span className="block">Our</span>
              <span className="block text-brand">Services</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-black/70 font-body max-w-lg">
              Kami menyediakan berbagai layanan digital untuk membantu bisnis
              Anda berkembang di era digital. Dari development hingga marketing,
              semuanya ada di sini.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm uppercase tracking-wide transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-brand text-white border-brand shadow-lg"
                    : "border-black/20 text-black hover:border-brand hover:text-brand"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full transition-colors ${
                    activeCategory === category.id ? "bg-accent" : "bg-black/30"
                  }`}
                />
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredServices.map((service, index) => (
            <div
              key={service.title}
              className="group relative flex flex-col rounded-2xl border border-black/10 bg-gradient-to-b from-white to-neutral-50 p-6 hover:border-brand/30 hover:shadow-card transition-all duration-300 overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand/10 text-2xl mb-5 group-hover:bg-brand group-hover:scale-110 transition-all duration-300">
                {service.icon}
              </div>

              <h3 className="text-lg font-bold uppercase tracking-wide mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-black/70 font-body leading-relaxed flex-grow">
                {service.description}
              </p>

              {/* Hover arrow */}
              <div className="mt-4 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white">
                  <svg
                    className="h-5 w-5"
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

              {/* Decorative corner */}
              <div className="absolute -top-10 -right-10 w-20 h-20 bg-accent/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>

        {/* CTA Card */}
        <div className="mt-12 rounded-3xl bg-gradient-to-r from-brand to-dark p-8 sm:p-12 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl sm:text-3xl uppercase tracking-wide">
              Butuh Layanan Khusus?
            </h3>
            <p className="mt-2 text-white/80 font-body">
              Hubungi kami untuk diskusi kebutuhan proyek Anda.
            </p>
          </div>
          <a
            href="#contact"
            className="group flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-bold uppercase tracking-wide text-brand hover:bg-white transition-all duration-300 shrink-0"
          >
            Contact Us
            <svg
              className="h-5 w-5 group-hover:translate-x-1 transition-transform"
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
          </a>
        </div>
      </div>
    </section>
  );
}

export default Services;
