function AboutUs() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-brand text-white py-20"
    >
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Left Side: Images/Graphics */}
          <div className="relative">
            <div className="aspect-square rounded-[2rem] bg-white/5 border border-white/10 overflow-hidden relative backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand to-transparent opacity-50 z-10"></div>
              {/* Placeholder Image replacement */}
              <div className="w-full h-full object-cover flex items-center justify-center text-white/20">
                <svg
                  className="w-32 h-32"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={0.5}
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                  />
                </svg>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-8 -right-8 bg-accent text-brand p-6 rounded-2xl shadow-xl rotate-3">
              <p className="text-4xl font-bold uppercase">5+</p>
              <p className="text-xs uppercase tracking-widest mt-1 font-bold">
                Years of
                <br />
                Excellence
              </p>
            </div>
          </div>

          {/* Right Side: Text */}
          <div className="lg:pl-10">
            <p className="text-xs uppercase tracking-[0.4em] text-accent mb-4">
              Prolog
            </p>
            <h2 className="text-[clamp(2.5rem,5vw,3.5rem)] leading-[0.95] uppercase mb-8">
              <span className="block">Mengenal</span>
              <span className="block text-gradient">Lebih Dekat</span>
            </h2>

            <p className="text-base leading-relaxed text-white/80 font-body mb-6">
              Berawal dari sebuah ide sederhana,{" "}
              <strong>TIBA TIBA AGENCY</strong> lahir untuk mengisi ruang kosong
              antara kreativitas dan teknologi. Kami tidak hanya membuat desain
              yang indah, tetapi juga menciptakan solusi digital yang dapat
              diukur dan berdampak panjang.
            </p>

            <p className="text-base leading-relaxed text-white/80 font-body mb-10">
              Visi kami adalah menjadi mitra strategis terbaik bagi setiap brand
              yang ingin melakukan transformasi digital secara menyeluruh. Misi
              kami sederhana: Memberikan ide-ide liar yang rasional untuk
              diwujudkan.
            </p>

            <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
              <div>
                <p className="text-3xl font-bold text-accent mb-2">150+</p>
                <p className="text-xs uppercase tracking-wider text-white/50">
                  Proyek Selesai
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold text-accent mb-2">99%</p>
                <p className="text-xs uppercase tracking-wider text-white/50">
                  Klien Puas
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
