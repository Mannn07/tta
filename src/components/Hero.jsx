const stats = [
  { value: "150+", label: "Projects Done" },
  { value: "50+", label: "Happy Clients" },
  { value: "5+", label: "Years Experience" },
];

const badges = ["Award Winning", "Top Creative Team", "Global Experts"];

function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen pt-32 pb-20 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-pattern opacity-30 pointer-events-none" />

      {/* Floating Elements */}
      <div className="absolute top-40 right-10 w-20 h-20 rounded-full bg-accent/20 blur-2xl animate-float" />
      <div
        className="absolute bottom-40 left-10 w-32 h-32 rounded-full bg-white/10 blur-3xl animate-float"
        style={{ animationDelay: "1s" }}
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] items-center">
          {/* Left Content */}
          <div className="animate-fadeIn">
            <div className="flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-white/70">
              <span
                className="h-px w-12 bg-gradient-to-r from-transparent to-accent"
                aria-hidden
              />
              <span>Digital Creative Agency</span>
            </div>

            <h1 className="mt-8 text-[clamp(2.5rem,8vw,6rem)] leading-[0.9] tracking-tight">
              <span className="block">WE CREATE</span>
              <span className="block text-gradient">DIGITAL</span>
              <span className="block">EXPERIENCES</span>
            </h1>

            <p className="mt-8 max-w-lg text-base leading-relaxed text-white/80 font-body">
              TIBA TIBA AGENCY adalah studio kreatif yang menghadirkan solusi
              digital untuk brand modern. Dari web development hingga social
              media marketing, kami siap membantu bisnis Anda berkembang.
            </p>

            {/* Badges */}
            <div className="mt-10 flex flex-wrap gap-3">
              {badges.map((badge, index) => (
                <span
                  key={badge}
                  className="flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-4 py-2 text-xs uppercase tracking-wide backdrop-blur-sm animate-fadeIn"
                  style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {badge}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="group flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-bold uppercase tracking-wide text-brand hover:bg-white hover:shadow-glow transition-all duration-300"
              >
                Start Project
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
              <a
                href="#projects"
                className="flex items-center gap-3 rounded-full border border-white/40 px-8 py-4 text-sm uppercase tracking-wide hover:bg-white/10 transition-colors"
              >
                View Works
              </a>
            </div>
          </div>

          {/* Right Content - Stats Card */}
          <div
            className="relative animate-slideUp"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="rounded-[2.5rem] bg-white/10 p-8 backdrop-blur-md border border-white/20 shadow-cta">
              {/* Agency Name Display */}
              <div className="mb-8 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-accent/20 border border-accent/40 mb-4 animate-pulseGlow">
                  <span className="text-3xl font-bold text-accent">TT</span>
                </div>
                <p className="text-2xl uppercase tracking-[0.3em]">TIBA TIBA</p>
                <p className="text-xs text-white/60 tracking-[0.5em] mt-1">
                  AGENCY
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 border-t border-white/20 pt-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-2xl sm:text-3xl font-bold text-accent">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[0.65rem] uppercase tracking-wider text-white/70">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating CTA Button */}
            <a
              href="#projects"
              className="absolute -right-4 -bottom-4 flex h-20 w-20 items-center justify-center rounded-full bg-black text-white shadow-xl hover:bg-accent hover:text-brand transition-all duration-300 group"
              aria-label="Explore projects"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-8 w-8 group-hover:rotate-45 transition-transform"
              >
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
