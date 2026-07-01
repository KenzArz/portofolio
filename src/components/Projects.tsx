import { useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ExternalLink, GitBranch } from 'lucide-react';

const projects = [
  {
    num: '01',
    title: 'EdukasiId',
    tagline: 'Platform Materi Pendidikan Agama',
    desc: 'Platform edukasi berbasis web sebagai repositori digital materi kuliah Pendidikan Agama. Dibangun dengan UI responsif untuk memudahkan akses modul dan navigasi antar topik yang efisien.',
    stack: ['React', 'JavaScript', 'Node.js', 'Tailwind CSS', 'Vercel'],
    github: 'https://github.com/KenzArz',
    demo: '#',
    year: '2025',
    color: '#64ffda',
    mockupLabel: 'Web App',
    mockupIcon: '🌐',
  },
  {
    num: '02',
    title: 'UMKM Desa Gandoang',
    tagline: 'Sistem Manajemen Berbasis Web',
    desc: 'Sistem manajemen untuk membantu perangkat desa mengelola UMKM lokal — lengkap dengan fitur pemasaran digital, CRUD produk, dan laporan terintegrasi.',
    stack: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    github: 'https://github.com/KenzArz',
    demo: '#',
    year: '2026',
    color: '#a8b2d8',
    mockupLabel: 'Web App',
    mockupIcon: '🏪',
  },
  {
    num: '03',
    title: 'G-Stock',
    tagline: 'Aplikasi Kasir (POS) Desktop',
    desc: 'Aplikasi desktop Point of Sale untuk manajemen inventaris dan pemrosesan transaksi real-time, dengan GUI JavaFX yang intuitif dan monitoring riwayat stok.',
    stack: ['Java', 'MySQL', 'JDBC', 'JavaFX', 'SceneBuilder'],
    github: 'https://github.com/KenzArz',
    demo: null,
    year: '2025',
    color: '#ffb347',
    mockupLabel: 'Desktop App',
    mockupIcon: '🖥️',
  },
  {
    num: '04',
    title: 'IoT RFID Attendance',
    tagline: 'Simulasi Absensi + Web Dashboard',
    desc: 'Simulasi sistem absensi IoT dengan RFID-RC522 & ESP32. Setiap tap kartu tercatat real-time di dashboard web dark-mode dengan statistik kehadiran live dan filter data.',
    stack: ['Arduino/ESP32', 'Wokwi', 'PHP', 'MySQL', 'HTML/CSS/JS'],
    github: 'https://github.com/KenzArz',
    demo: null,
    year: '2026',
    color: '#c084fc',
    mockupLabel: 'IoT + Web',
    mockupIcon: '📡',
  },
];

function TiltCard({ project, inView, index }: { project: typeof projects[0]; inView: boolean; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-4, 4]), { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      data-cursor="true"
    >
      <div
        className={`bg-[#112240] rounded border transition-all duration-300 overflow-hidden ${
          hovered ? 'border-[rgba(100,255,218,0.4)] shadow-[0_20px_40px_rgba(0,0,0,0.5)]' : 'border-mint-border'
        }`}
      >
        {/* Mockup preview area */}
        <div
          className="h-40 relative overflow-hidden flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, #0d2137 0%, ${project.color}12 100%)` }}
        >
          {/* Browser chrome mockup */}
          <div className="w-4/5 bg-[#0a192f] rounded-t border border-[rgba(255,255,255,0.08)] shadow-lg">
            <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[rgba(255,255,255,0.05)]">
              <div className="w-2 h-2 rounded-full" style={{ background: '#ff5f57' }} />
              <div className="w-2 h-2 rounded-full" style={{ background: '#febc2e' }} />
              <div className="w-2 h-2 rounded-full" style={{ background: '#28c840' }} />
              <div className="flex-1 mx-2 bg-[#112240] rounded-sm h-3 flex items-center px-2">
                <span className="font-mono text-[8px] text-slate/40 truncate">
                  {project.title.toLowerCase().replace(/\s/g, '-')}.vercel.app
                </span>
              </div>
            </div>
            <div className="p-3 h-16 flex items-center justify-center">
              <span className="text-2xl">{project.mockupIcon}</span>
            </div>
          </div>
          {/* Label tag */}
          <div
            className="absolute top-3 right-3 font-mono text-[10px] px-2 py-0.5 rounded-sm border"
            style={{ color: project.color, borderColor: `${project.color}40`, background: `${project.color}10` }}
          >
            {project.mockupLabel}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <span className="font-mono text-xs mb-1 block" style={{ color: project.color }}>{project.num}</span>
              <h3 className="font-display text-lg font-bold text-white-ish" style={{ fontFamily: 'Syne, sans-serif' }}>
                {project.title}
              </h3>
              <p className="text-slate text-xs mt-0.5">{project.tagline}</p>
            </div>
            <span className="font-mono text-xs text-slate/40">{project.year}</span>
          </div>

          <p className="text-slate text-sm leading-relaxed mb-5">{project.desc}</p>

          {/* Stack */}
          <div className="flex flex-wrap gap-2 mb-5">
            {project.stack.map((s) => (
              <span key={s} className="font-mono text-[10px] text-slate/60">{s}</span>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate hover:text-mint transition-colors"
              aria-label="GitHub"
              style={{ cursor: 'none' }}
            >
              <GitBranch size={16} />
            </a>
            {project.demo && project.demo !== '#' && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate hover:text-mint transition-colors"
                aria-label="Live Demo"
                style={{ cursor: 'none' }}
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" ref={ref} className="py-20 px-6 lg:px-24">
      <div className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-14"
        >
          <span className="counter-num">04.</span>
          <h2 className="font-display text-2xl font-bold text-white-ish" style={{ fontFamily: 'Syne, sans-serif' }}>
            Proyek
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-mint/20 to-transparent max-w-xs" />
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6" style={{ perspective: '1200px' }}>
          {projects.map((p, i) => (
            <TiltCard key={p.num} project={p} inView={inView} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
