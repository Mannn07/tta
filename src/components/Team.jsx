const teamMembers = [
  {
    name: "John Doe",
    role: "Creative Director",
    image: "🧔",
  },
  {
    name: "Jane Smith",
    role: "Lead Developer",
    image: "👩‍💻",
  },
  {
    name: "Mike Johnson",
    role: "UI/UX Designer",
    image: "👨‍🎨",
  },
  {
    name: "Sarah Williams",
    role: "Marketing Strategist",
    image: "👩‍💼",
  },
];

function Team() {
  return (
    <section
      id="team"
      className="bg-white text-black py-20 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.4em] text-brand mb-4">
            The Minds Behind
          </p>
          <h2 className="text-[clamp(2.5rem,5vw,4rem)] leading-[0.95] uppercase">
            <span className="block">Meet Our</span>
            <span className="block text-brand">Super Team</span>
          </h2>
          <p className="mt-6 mx-auto max-w-2xl text-base leading-relaxed text-black/70 font-body">
            Karya hebat selalu datang dari kolaborasi pemikiran hebat. Inilah
            orang-orang di balik layar TIBA TIBA AGENCY yang siap mengubah ide
            menjadi nyata.
          </p>
        </div>

        {/* Grid Team */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <div
              key={member.name}
              className="group relative flex flex-col items-center p-8 rounded-[2rem] border border-black/10 bg-neutral-50 hover:bg-white hover:border-brand/30 hover:shadow-xl transition-all duration-500 overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Avatar placeholder (Emoji) */}
              <div className="relative w-32 h-32 mb-6 rounded-full bg-brand/10 text-6xl flex justify-center items-center group-hover:scale-110 transition-transform duration-500">
                {member.image}
              </div>

              <h3 className="text-lg font-bold uppercase tracking-wide text-center relative z-10">
                {member.name}
              </h3>
              <p className="text-sm text-brand font-bold tracking-widest uppercase mt-2 relative z-10">
                {member.role}
              </p>

              {/* Social Links (Placeholder) */}
              <div className="flex gap-3 mt-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 relative z-10">
                <span className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-xs hover:bg-brand hover:text-white cursor-pointer transition-colors">
                  in
                </span>
                <span className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-xs hover:bg-brand hover:text-white cursor-pointer transition-colors">
                  tw
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
