const marqueeText = [
  "CREATIVE SOLUTIONS",
  "DIGITAL EXCELLENCE",
  "BRAND STRATEGY",
  "WEB DEVELOPMENT",
  "SOCIAL MEDIA",
  "TIBA TIBA AGENCY",
];

function Marquee() {
  return (
    <div className="relative bg-black py-8 text-white overflow-hidden border-y border-white/10">
      {/* Gradient overlays */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

      <div className="flex animate-marquee gap-16 whitespace-nowrap text-3xl sm:text-5xl">
        {[...Array(4)].map((_, outerIndex) => (
          <div key={outerIndex} className="flex gap-16 items-center">
            {marqueeText.map((text, idx) => (
              <span
                key={`${text}-${outerIndex}`}
                className="flex items-center gap-8"
              >
                <span className="tracking-[0.2em] hover:text-accent transition-colors cursor-default">
                  {text}
                </span>
                <span
                  className={`h-3 w-3 rounded-full ${
                    idx % 2 === 0 ? "bg-accent" : "bg-white/40"
                  }`}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
