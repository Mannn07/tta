import { useState } from "react";

const contactInfo = [
  {
    icon: "📍",
    label: "Location",
    value: "Jakarta, Indonesia",
    link: null,
  },
  {
    icon: "📧",
    label: "Email",
    value: "hello@tibatiba.agency",
    link: "mailto:hello@tibatiba.agency",
  },
  {
    icon: "📱",
    label: "Phone",
    value: "+62 812 3456 7890",
    link: "tel:+6281234567890",
  },
  {
    icon: "💬",
    label: "WhatsApp",
    value: "Chat with us",
    link: "https://wa.me/6281234567890",
  },
];

const socialLinks = [
  { name: "Instagram", icon: "📸", url: "#" },
  { name: "LinkedIn", icon: "💼", url: "#" },
  { name: "Dribbble", icon: "🏀", url: "#" },
  { name: "Behance", icon: "🎨", url: "#" },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    budget: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: "", email: "", company: "", budget: "", message: "" });

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section
      id="contact"
      className="bg-[#060606] text-white relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand/20 rounded-full blur-3xl -translate-y-1/2" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.4em] text-accent mb-4">
            Get In Touch
          </p>
          <h2 className="text-[clamp(2rem,6vw,4rem)] leading-[0.95] uppercase">
            Let's Start Your <span className="text-gradient">Project</span>
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-base leading-relaxed text-white/70 font-body">
            Siap untuk membawa bisnis Anda ke level berikutnya? Hubungi kami
            sekarang dan mari wujudkan ide Anda menjadi kenyataan.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          {/* Contact Info */}
          <div>
            <div className="space-y-6">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl">
                    {info.icon}
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/50">
                      {info.label}
                    </p>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="text-lg font-medium hover:text-accent transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-lg font-medium">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-12">
              <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-6">
                Follow Us
              </p>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-xl hover:bg-accent hover:scale-110 transition-all duration-300"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Working Hours */}
            <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10">
              <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-4">
                Working Hours
              </p>
              <div className="space-y-2 font-body text-sm">
                <div className="flex justify-between">
                  <span className="text-white/70">Monday - Friday</span>
                  <span>09:00 - 18:00 WIB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Saturday</span>
                  <span>10:00 - 15:00 WIB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Sunday</span>
                  <span className="text-accent">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 sm:p-10">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mb-6">
                  <svg
                    className="w-10 h-10 text-accent"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold uppercase tracking-wide mb-2">
                  Terima Kasih!
                </h3>
                <p className="text-white/70 font-body">
                  Pesan Anda sudah kami terima. Tim kami akan segera menghubungi
                  Anda.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs uppercase tracking-wider text-white/50 mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors font-body"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs uppercase tracking-wider text-white/50 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors font-body"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-xs uppercase tracking-wider text-white/50 mb-2"
                    >
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors font-body"
                      placeholder="Your Company"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-xs uppercase tracking-wider text-white/50 mb-2"
                    >
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors font-body"
                    >
                      <option value="" className="bg-[#060606]">
                        Select budget
                      </option>
                      <option value="5-10" className="bg-[#060606]">
                        Rp 5 - 10 Juta
                      </option>
                      <option value="10-25" className="bg-[#060606]">
                        Rp 10 - 25 Juta
                      </option>
                      <option value="25-50" className="bg-[#060606]">
                        Rp 25 - 50 Juta
                      </option>
                      <option value="50+" className="bg-[#060606]">
                        Rp 50 Juta+
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs uppercase tracking-wider text-white/50 mb-2"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors resize-none font-body"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-3 rounded-xl bg-accent px-8 py-4 text-sm font-bold uppercase tracking-wide text-brand hover:bg-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <svg
                        className="animate-spin h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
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
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
