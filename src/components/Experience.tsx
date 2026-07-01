import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const experiences = [
  {
    period: '2026 — Sekarang',
    role: 'Asisten Laboratorium',
    org: 'Divisi Software Engineer · UNSIKA',
    bullets: [
      'Membimbing mahasiswa dalam praktikum pemrograman & pengembangan perangkat lunak.',
      'Membantu mahasiswa memahami Software Engineering dari dasar hingga lanjutan secara terstruktur.',
      'Menyusun modul dan materi ajar pendukung untuk laboratorium.',
    ],
  },
  {
    period: '2026 — Sekarang',
    role: 'Pemateri Study Club',
    org: 'Website Developer · Himtika UNSIKA',
    bullets: [
      'Mengajar dasar-dasar web development kepada mahasiswa Informatika.',
      'Materi mencakup HTML, CSS, JavaScript, dan prinsip halaman web yang responsif.',
    ],
  },
  {
    period: 'Oktober 2025',
    role: 'Divisi Peralatan IT',
    org: 'Bootcamp 2025',
    bullets: [
      'Menyiapkan seluruh kebutuhan peralatan teknis acara tepat waktu.',
      'Melakukan instalasi & pemeliharaan infrastruktur untuk meminimalisir kendala teknis.',
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });
  const [active, setActive] = useState(0);

  return (
    <section id="experience" ref={ref} className="py-20 px-6 lg:px-24">
      <div className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-14"
        >
          <span className="counter-num">03.</span>
          <h2 className="font-display text-2xl font-bold text-white-ish" style={{ fontFamily: 'Syne, sans-serif' }}>
            Pengalaman & Organisasi
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-mint/20 to-transparent max-w-xs" />
        </motion.div>

        {/* Tab layout (Brittany Chiang style) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-col sm:flex-row gap-0"
        >
          {/* Tab list */}
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-visible border-b sm:border-b-0 sm:border-l-2 border-[#1d3557] min-w-[180px] flex-shrink-0">
            {experiences.map((exp, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`text-left px-5 py-3 font-mono text-sm whitespace-nowrap transition-all duration-200 border-b-2 sm:border-b-0 sm:border-l-2 -mb-[2px] sm:mb-0 sm:-ml-[2px] ${
                  active === i
                    ? 'border-mint text-mint bg-mint/5'
                    : 'border-transparent text-slate hover:text-mint hover:bg-mint/5'
                }`}
                style={{ cursor: 'none' }}
              >
                {exp.role.split(' ').slice(0, 2).join(' ')}
              </button>
            ))}
          </div>

          {/* Content panel */}
          <div className="sm:pl-10 pt-6 sm:pt-0 flex-1 min-h-[200px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mb-1">
                  <h3 className="font-display text-xl font-semibold text-white-ish" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {experiences[active].role}{' '}
                    <span className="text-mint">@</span>{' '}
                    <span className="text-mint">{experiences[active].org.split('·')[0].trim()}</span>
                  </h3>
                  <p className="font-body text-sm text-slate/70 mt-0.5">{experiences[active].org}</p>
                </div>
                <p className="font-mono text-xs text-slate/50 mb-5">{experiences[active].period}</p>

                <ul className="space-y-3">
                  {experiences[active].bullets.map((b, i) => (
                    <li key={i} className="flex gap-3 text-slate text-sm leading-relaxed">
                      <span className="text-mint mt-1 flex-shrink-0">▸</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
