const infoBar = [
  { label: "Phone", value: "+62 812 3456 7890", icon: "📞" },
  { label: "Location", value: "Jakarta, Indonesia", icon: "📍" },
  { label: "Email", value: "hello@tibatiba.agency", icon: "✉️" },
];

const features = [
  {
    title: "Strategic Approach",
    description:
      "Kami menganalisis kebutuhan bisnis Anda secara mendalam sebelum membuat solusi.",
    icon: "🎯",
  },
  {
    title: "Creative Excellence",
    description:
      "Desain yang unik dan memorable untuk membedakan brand Anda dari kompetitor.",
    icon: "✨",
  },
  {
    title: "Result Driven",
    description:
      "Fokus pada hasil nyata yang dapat diukur untuk pertumbuhan bisnis Anda.",
    icon: "📈",
  },
];

function BrandShowcase() {
  return (
    <section className="bg-white text-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:px-10">
        {/* Info Bar */}
        <div className="flex flex-col gap-4 border-b border-black/10 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-white text-lg font-bold">
              TT
            </div>
            <div>
              <span className="block text-sm font-bold uppercase tracking-[0.2em]">
                TIBA TIBA
              </span>
              <span className="block text-xs text-black/60 tracking-[0.3em]">
                AGENCY
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-8">
            {infoBar.map((item) => (
              <div key={item.label} className="flex items-center gap-3 text-sm">
                <span className="text-lg">{item.icon}</span>
                <div className="flex flex-col">
                  <span className="text-[0.65rem] uppercase text-black/50 tracking-wider">
                    {item.label}
                  </span>
                  <span className="text-black font-medium">{item.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="mt-16 grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-brand mb-4">
              Why Choose Us
            </p>
            <h2 className="text-[clamp(2rem,6vw,4rem)] leading-[0.95] uppercase">
              <span className="block">Every Design</span>
              <span className="block">We Create Is</span>
              <span className="block text-brand">Crafted With</span>
              <span className="block">Precision</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-black/70 font-body max-w-lg">
              Di TIBA TIBA AGENCY, kami percaya bahwa setiap proyek adalah
              kesempatan untuk menciptakan sesuatu yang luar biasa. Tim kami
              menggabungkan kreativitas dengan strategi untuk menghasilkan karya
              yang berdampak.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group flex gap-5 rounded-2xl border border-black/10 bg-gradient-to-r from-white to-neutral-50 p-6 hover:border-brand/30 hover:shadow-card transition-all duration-300"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-2xl group-hover:bg-brand group-hover:scale-110 transition-all duration-300">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-wide">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-black/70 font-body leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Banner */}
        <div className="mt-16 rounded-3xl bg-brand p-8 sm:p-12 text-white">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { value: "150+", label: "Projects Completed" },
              { value: "50+", label: "Happy Clients" },
              { value: "5+", label: "Years Experience" },
              { value: "24/7", label: "Support Available" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-accent">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs uppercase tracking-wider text-white/70">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrandShowcase;
