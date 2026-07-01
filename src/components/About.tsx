import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const highlights = [
  { label: 'IPK', value: '3.96', sub: '/ 4.0' },
  { label: 'Semester', value: '4', sub: 'aktif' },
  { label: 'Proyek', value: '4+', sub: 'deployed' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });

  return (
    <section id="about" ref={ref} className="py-28 px-6 lg:px-24">
      <div className="max-w-5xl mx-auto">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-14"
        >
          <span className="counter-num">01.</span>
          <h2 className="font-display text-2xl font-bold text-white-ish" style={{ fontFamily: 'Syne, sans-serif' }}>
            Tentang Saya
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-mint/20 to-transparent max-w-xs" />
        </motion.div>

        {/* Asymmetric grid — text left, stats right */}
        <div className="grid lg:grid-cols-[3fr_2fr] gap-16 items-start">

          {/* Text block */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="space-y-5 text-slate text-base leading-relaxed"
          >
            <p>
              Saya <span className="text-slate-light font-medium">Aldi</span> — mahasiswa Informatika
              di Universitas Singaperbangsa Karawang yang lebih suka{' '}
              <span className="text-white-ish">membangun sistem yang berfungsi</span> daripada sekadar
              menyelesaikan tugas kuliah.
            </p>
            <p>
              Fokus saya ada di <span className="text-mint">Back-End Development</span>: merancang
              RESTful API dengan <span className="text-slate-light">Node.js + Express.js</span>,
              mengelola data di <span className="text-slate-light">MySQL</span> dan{' '}
              <span className="text-slate-light">MongoDB</span>, sampai eksplorasi sistem IoT.
              Semuanya dari proyek nyata yang sudah di-deploy.
            </p>
            <p>
              Di luar coding, saya aktif mengajar sebagai{' '}
              <span className="text-slate-light">Asisten Laboratorium</span> dan pemateri
              Study Club Himtika — karena bagi saya, memahami sesuatu baru tuntas
              kalau bisa dijelaskan ke orang lain.
            </p>

            {/* Skills snippet */}
            <div className="mt-6 font-mono text-xs text-slate/70 bg-[#112240] rounded border border-mint-border p-4">
              <span className="text-mint/50">// hal-hal yang sering saya sentuh</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {['Node.js', 'Express.js', 'MySQL', 'MongoDB', 'React', 'PHP', 'Java', 'REST API'].map((s) => (
                  <span key={s} className="text-mint text-[11px]">{s}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Stats — offset top intentionally */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="lg:pt-8 space-y-4"
          >
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="bg-[#112240] border border-mint-border rounded p-6 flex items-end justify-between group hover:border-mint/40 transition-colors duration-300"
              >
                <div>
                  <p className="font-mono text-xs text-slate/60 mb-1">{h.label}</p>
                  <p className="font-display text-4xl font-bold text-white-ish group-hover:text-mint transition-colors duration-300" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {h.value}
                  </p>
                </div>
                <p className="font-mono text-xs text-slate/50 pb-1">{h.sub}</p>
              </motion.div>
            ))}

            {/* Achievement badge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="border border-dashed border-mint/20 rounded p-4 text-center"
            >
              <p className="font-mono text-[10px] text-mint/60 mb-1">🏆 Prestasi</p>
              <p className="text-xs text-slate-light leading-relaxed">
                Juara 2 Competitive Programming<br />
                <span className="text-mint">SEMANTIK 9.0</span> — 2025
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
