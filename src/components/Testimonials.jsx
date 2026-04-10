import { useState, useEffect } from "react";

const testimonials = [
  {
    name: "Andi Pratama",
    role: "CEO, TechStartup ID",
    content:
      "TIBA TIBA AGENCY benar-benar memahami kebutuhan kami. Hasil kerja mereka sangat memuaskan dan profesional. Website yang mereka buat meningkatkan konversi kami hingga 40%!",
    rating: 5,
  },
  {
    name: "Sarah Wijaya",
    role: "Marketing Director, Fashion Brand",
    content:
      "Tim yang sangat kreatif dan responsif. Mereka berhasil mentransformasi brand kami menjadi lebih modern dan menarik. Highly recommended!",
    rating: 5,
  },
  {
    name: "Budi Santoso",
    role: "Owner, Kopi Nusantara",
    content:
      "Dari desain logo hingga social media management, semuanya dikerjakan dengan sempurna. Penjualan kami naik 60% setelah rebranding.",
    rating: 5,
  },
  {
    name: "Lisa Chen",
    role: "Founder, GreenLife",
    content:
      "Campaign yang mereka buat sangat impactful. Reach dan engagement kami meningkat drastis. Terima kasih TIBA TIBA AGENCY!",
    rating: 5,
  },
];

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  return (
    <section
      id="testimonials"
      className="bg-brand text-white relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.4em] text-accent mb-4">
            Testimonials
          </p>
          <h2 className="text-[clamp(2rem,6vw,4rem)] leading-[0.95] uppercase">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
        </div>

        {/* Testimonial Cards */}
        <div className="relative">
          {/* Main testimonial */}
          <div
            className="bg-white/10 backdrop-blur-md rounded-3xl p-8 sm:p-12 border border-white/20"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
              {/* Quote icon */}
              <div className="shrink-0">
                <div className="w-20 h-20 rounded-2xl bg-accent/20 flex items-center justify-center">
                  <svg
                    className="w-10 h-10 text-accent"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
              </div>

              {/* Content */}
              <div className="flex-grow text-center lg:text-left">
                <p className="text-lg sm:text-xl leading-relaxed font-body text-white/90 mb-6">
                  "{testimonials[activeIndex].content}"
                </p>

                {/* Rating */}
                <div className="flex justify-center lg:justify-start gap-1 mb-4">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-accent"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Author */}
                <div>
                  <p className="font-bold text-lg uppercase tracking-wide">
                    {testimonials[activeIndex].name}
                  </p>
                  <p className="text-sm text-white/60">
                    {testimonials[activeIndex].role}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "w-8 bg-accent"
                    : "w-3 bg-white/30 hover:bg-white/50"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Navigation arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none px-4">
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (prev) =>
                    (prev - 1 + testimonials.length) % testimonials.length
                )
              }
              className="pointer-events-auto w-12 h-12 rounded-full bg-white/10 hover:bg-accent text-white hover:text-brand flex items-center justify-center transition-all duration-300 -translate-x-6 lg:-translate-x-16"
              aria-label="Previous testimonial"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % testimonials.length)
              }
              className="pointer-events-auto w-12 h-12 rounded-full bg-white/10 hover:bg-accent text-white hover:text-brand flex items-center justify-center transition-all duration-300 translate-x-6 lg:translate-x-16"
              aria-label="Next testimonial"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Client logos placeholder */}
        <div className="mt-16 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-white/50 mb-8">
            Trusted By Leading Brands
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-50">
            {["Brand 1", "Brand 2", "Brand 3", "Brand 4", "Brand 5"].map(
              (brand) => (
                <div
                  key={brand}
                  className="px-6 py-3 rounded-lg bg-white/5 text-sm tracking-wider"
                >
                  {brand}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
