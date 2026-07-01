import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });

  return (
    <section id="education" ref={ref} className="py-20 px-6 lg:px-24">
      <div className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-14"
        >
          <span className="counter-num">02.</span>
          <h2 className="font-display text-2xl font-bold text-white-ish" style={{ fontFamily: 'Syne, sans-serif' }}>
            Pendidikan
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-mint/20 to-transparent max-w-xs" />
        </motion.div>

        {/* Right-aligned layout to break symmetry */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:ml-auto lg:w-4/5"
        >
          <div className="relative pl-6 border-l-2 border-mint/30">
            {/* Dot */}
            <div className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full bg-mint" />

            <div className="mb-1 flex items-center gap-3 flex-wrap">
              <h3 className="font-display text-xl font-bold text-white-ish" style={{ fontFamily: 'Syne, sans-serif' }}>
                Universitas Singaperbangsa Karawang
              </h3>
              <span className="font-mono text-xs text-mint border border-mint/30 px-2 py-0.5 rounded-sm">
                2024 — Sekarang
              </span>
            </div>
            <p className="font-body text-slate-light text-sm mb-5">S1 Informatika</p>

            <div className="grid sm:grid-cols-2 gap-4">
              {/* GPA */}
              <div className="bg-[#112240] p-5 rounded border border-mint-border">
                <p className="font-mono text-[10px] text-slate/60 uppercase tracking-wider mb-2">IPK</p>
                <div className="flex items-end gap-2">
                  <span className="font-display text-5xl font-bold text-mint" style={{ fontFamily: 'Syne, sans-serif' }}>3.96</span>
                  <span className="font-mono text-slate text-sm mb-1">/ 4.0</span>
                </div>
                {/* Custom GPA bar */}
                <div className="mt-3 h-1 bg-[#1d3557] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: '99%' } : {}}
                    transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-mint/60 to-mint rounded-full"
                  />
                </div>
              </div>

              {/* Achievement */}
              <div className="bg-[#112240] p-5 rounded border border-mint-border flex flex-col justify-between">
                <p className="font-mono text-[10px] text-slate/60 uppercase tracking-wider mb-2">Prestasi</p>
                <div>
                  <p className="font-display text-lg font-bold text-white-ish leading-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
                    Juara&nbsp;2
                  </p>
                  <p className="font-body text-slate text-sm mt-1 leading-relaxed">
                    Competitive Programming<br />
                    SEMANTIK 9.0 — 2025
                  </p>
                </div>
                <span className="mt-3 inline-block font-mono text-[10px] text-mint/70">🏆</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
