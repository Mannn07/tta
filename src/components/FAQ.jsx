import { useState } from "react";

const faqs = [
  {
    question: "Berapa lama waktu pengerjaan project?",
    answer:
      "Waktu pengerjaan bervariasi tergantung kompleksitas project. Untuk website sederhana biasanya 2-4 minggu, sedangkan project yang lebih kompleks bisa memakan waktu 1-3 bulan. Kami akan memberikan timeline yang jelas di awal project.",
  },
  {
    question: "Bagaimana proses kerja sama dengan TIBA TIBA AGENCY?",
    answer:
      "Proses dimulai dengan konsultasi gratis untuk memahami kebutuhan Anda. Kemudian kami akan membuat proposal dan timeline. Setelah deal, tim kami akan mulai bekerja dengan update berkala. Revisi tersedia sesuai paket yang dipilih.",
  },
  {
    question: "Apakah ada garansi untuk setiap project?",
    answer:
      "Ya, kami memberikan garansi maintenance selama 1-3 bulan setelah project selesai (tergantung paket). Selama periode ini, kami akan membantu memperbaiki bug atau masalah teknis tanpa biaya tambahan.",
  },
  {
    question: "Berapa biaya untuk membuat website?",
    answer:
      "Biaya pembuatan website mulai dari Rp 5 juta untuk landing page sederhana. Untuk website yang lebih kompleks seperti e-commerce atau web application, harga bisa bervariasi. Hubungi kami untuk mendapatkan penawaran yang sesuai dengan kebutuhan Anda.",
  },
  {
    question: "Apakah bisa request revisi?",
    answer:
      "Tentu! Setiap paket kami sudah termasuk beberapa kali revisi. Kami ingin memastikan hasil akhir sesuai dengan ekspektasi Anda. Revisi tambahan di luar paket juga bisa diatur dengan biaya yang reasonable.",
  },
  {
    question: "Apakah melayani client dari luar kota/luar negeri?",
    answer:
      "Ya, kami melayani client dari seluruh Indonesia dan juga luar negeri. Komunikasi bisa dilakukan via online meeting (Zoom/Google Meet), WhatsApp, atau email. Jarak bukan halangan untuk berkolaborasi!",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-white text-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.4em] text-brand mb-4">
            FAQ
          </p>
          <h2 className="text-[clamp(2rem,6vw,4rem)] leading-[0.95] uppercase">
            Frequently Asked <span className="text-brand">Questions</span>
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-base leading-relaxed text-black/70 font-body">
            Punya pertanyaan? Temukan jawabannya di sini. Jika masih ada yang
            ingin ditanyakan, jangan ragu untuk menghubungi kami.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`rounded-2xl border transition-all duration-300 ${
                openIndex === index
                  ? "border-brand bg-brand/5"
                  : "border-black/10 hover:border-brand/30"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full flex items-center justify-between gap-4 p-6 text-left"
              >
                <span className="font-bold text-lg uppercase tracking-wide pr-4">
                  {faq.question}
                </span>
                <span
                  className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    openIndex === index
                      ? "bg-brand text-white rotate-180"
                      : "bg-black/5 text-black"
                  }`}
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
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <p className="px-6 pb-6 text-black/70 font-body leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-black/70 font-body mb-6">
            Masih ada pertanyaan lain?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 rounded-full bg-brand px-8 py-4 text-sm font-bold uppercase tracking-wide text-white hover:bg-dark transition-colors"
          >
            Hubungi Kami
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
          </a>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
