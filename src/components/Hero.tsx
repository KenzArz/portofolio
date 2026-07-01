import { useEffect, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Mail, Link, GitBranch } from 'lucide-react';

// ─── Helpers ──────────────────────────────────────────────────────────────────
function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}
function randomWaypoint(radius: number) {
  const angle = randomBetween(0, Math.PI * 2);
  const dist  = randomBetween(radius * 0.25, radius);
  return { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist };
}

// Pulse durations fixed at module load so they never change between renders
const GLOW_DUR  = randomBetween(3.4, 5.0);
const PULSE_DUR = randomBetween(3.0, 4.6);

// ─── FloatingDot ──────────────────────────────────────────────────────────────
function FloatingDot() {
  // Source motion values — we call .set() to trigger the springs
  const srcX = useMotionValue(0);
  const srcY = useMotionValue(0);

  // Core spring: slow, organic drift
  const coreX = useSpring(srcX, { stiffness: 14, damping: 9, mass: 1.2 });
  const coreY = useSpring(srcY, { stiffness: 14, damping: 9, mass: 1.2 });

  // Trail spring: lazier so it lags visually behind the core
  const trailX = useSpring(srcX, { stiffness: 6, damping: 7, mass: 1.6 });
  const trailY = useSpring(srcY, { stiffness: 6, damping: 7, mass: 1.6 });

  // pulseKey increments to nudge the pulse animation into a new phase
  const [pulseKey, setPulseKey] = useState(0);

  const drift = useCallback(() => {
    const { x, y } = randomWaypoint(60);
    srcX.set(x);
    srcY.set(y);
    const duration = randomBetween(4200, 9000);
    const id = setTimeout(() => {
      setPulseKey((k) => k + 1);
      drift();
    }, duration);
    return id;
  }, [srcX, srcY]);

  useEffect(() => {
    const id = drift();
    return () => clearTimeout(id);
  }, [drift]);

  return (
    <>
      {/* Trail — lazier spring, so it visually chases the core */}
      <motion.div
        style={{
          x: trailX,
          y: trailY,
          position: 'absolute',
          top: 0,
          left: 0,
          willChange: 'transform',
          pointerEvents: 'none',
        }}
      >
        <div style={{
          width: 11,
          height: 11,
          borderRadius: '50%',
          background: 'rgba(100,255,218,0.14)',
          filter: 'blur(4px)',
          transform: 'translate(-50%,-50%)',
        }} />
      </motion.div>

      {/* Core dot + glow ring */}
      <motion.div
        style={{
          x: coreX,
          y: coreY,
          position: 'absolute',
          top: 0,
          left: 0,
          willChange: 'transform',
          pointerEvents: 'none',
        }}
      >
        {/* Glow ring */}
        <motion.div
          key={`glow-${pulseKey}`}
          animate={{ scale: [1, 1.7, 1], opacity: [0.28, 0.07, 0.28] }}
          transition={{ duration: GLOW_DUR, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(100,255,218,0.65) 0%, transparent 70%)',
            filter: 'blur(8px)',
            transform: 'translate(-50%,-50%)',
            willChange: 'transform, opacity',
          }}
        />
        {/* Core */}
        <motion.div
          key={`core-${pulseKey}`}
          animate={{
            scale:   [0.88, 1.14, 0.93, 1.10, 0.90, 1.02],
            opacity: [0.72, 1.00, 0.82, 1.00, 0.76, 0.92],
          }}
          transition={{
            duration: PULSE_DUR,
            repeat: Infinity,
            ease: 'easeInOut',
            times: [0, 0.2, 0.4, 0.6, 0.8, 1],
          }}
          style={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: '#64ffda',
            boxShadow: '0 0 6px 2px rgba(100,255,218,0.6), 0 0 18px 5px rgba(100,255,218,0.18)',
            transform: 'translate(-50%,-50%)',
            willChange: 'transform, opacity',
          }}
        />
      </motion.div>
    </>
  );
}

// ─── Terminal typer ────────────────────────────────────────────────────────────
const LINES = [
  '> whoami',
  'aldi-wijaya',
  '> role',
  'Back-End Developer',
  '> stack',
  'Node.js · Express · MySQL · MongoDB',
  '> status',
  'Open to opportunities ✓',
];

function TerminalTyper() {
  const [displayed, setDisplayed] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (currentLine >= LINES.length) { setDone(true); return; }

    const line = LINES[currentLine];
    if (currentChar < line.length) {
      const t = setTimeout(() => {
        setDisplayed((prev) => {
          const next = [...prev];
          if (next.length <= currentLine) next.push('');
          next[currentLine] = line.slice(0, currentChar + 1);
          return next;
        });
        setCurrentChar((c) => c + 1);
      }, currentLine % 2 === 0 ? 45 : 28);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setCurrentLine((l) => l + 1);
        setCurrentChar(0);
      }, currentLine % 2 === 0 ? 180 : 320);
      return () => clearTimeout(t);
    }
  }, [currentLine, currentChar, done]);

  return (
    <div className="font-mono text-sm leading-7 select-none">
      {displayed.map((line, i) => {
        const isCommand = line.startsWith('>');
        return (
          <div key={i} className={isCommand ? 'text-slate' : 'text-mint'}>
            {isCommand
              ? <><span className="text-mint/50 mr-1">$</span>{line}</>
              : line}
            {i === displayed.length - 1 && !done && (
              <span className="inline-block w-[2px] h-[1em] bg-mint ml-[2px] align-middle animate-[blink_1s_step-end_infinite]" />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Animation variants ────────────────────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const EASE_CURVE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

const itemVariants = {
  hidden:   { opacity: 0, y: 24 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_CURVE } },
};

// ─── Hero ──────────────────────────────────────────────────────────────────────
export default function Hero() {
  const handleScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center px-6 lg:px-24 pt-16 overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(100,255,218,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(100,255,218,1) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* ── Floating dots ── */}
      {/* Dot A — lower-right, full brightness */}
      <div
        className="absolute pointer-events-none"
        style={{ right: '18%', bottom: '28%' }}
      >
        <FloatingDot />
      </div>
      {/* Dot B — upper-right, 50% opacity companion */}
      <div
        className="absolute pointer-events-none"
        style={{ right: '7%', top: '33%', opacity: 0.5 }}
      >
        <FloatingDot />
      </div>
      {/* Dot C — far left, very dim depth layer */}
      <div
        className="absolute pointer-events-none"
        style={{ left: '4%', bottom: '38%', opacity: 0.28 }}
      >
        <FloatingDot />
      </div>

      {/* ── Main content grid ── */}
      <div className="max-w-5xl mx-auto w-full grid lg:grid-cols-[1fr_auto] gap-16 items-center">

        {/* Left — copy */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p variants={itemVariants} className="font-mono text-mint text-sm mb-4">
            Halo, nama saya
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-white-ish leading-[1.05] mb-4"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Aldi Wijaya.
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="font-display text-4xl sm:text-5xl font-bold text-slate leading-tight mb-6"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Saya bangun hal-hal<br />
            <span className="text-mint">di sisi server.</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="font-body text-slate text-base max-w-md leading-relaxed mb-8"
          >
            Mahasiswa Informatika semester&nbsp;4 di UNSIKA, fokus membangun{' '}
            <span className="text-slate-light">RESTful API</span> yang scalable dan{' '}
            <span className="text-slate-light">sistem web</span> yang nyata — bukan hanya CRUD tutorial.
          </motion.p>

          {/* Social row */}
          <motion.div variants={itemVariants} className="flex items-center gap-5 mb-10">
            <a
              href="mailto:aldiwijaya201205@gmail.com"
              className="text-slate hover:text-mint transition-colors"
              aria-label="Email"
              style={{ cursor: 'none' }}
            >
              <Mail size={18} />
            </a>
            <a
              href="https://linkedin.com/in/aldi-wijaya"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate hover:text-mint transition-colors link-underline font-mono text-xs tracking-wider"
              style={{ cursor: 'none' }}
            >
              <span className="flex items-center gap-1.5"><Link size={14} />LinkedIn</span>
            </a>
            <a
              href="https://github.com/KenzArz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate hover:text-mint transition-colors link-underline font-mono text-xs tracking-wider"
              style={{ cursor: 'none' }}
            >
              <span className="flex items-center gap-1.5"><GitBranch size={14} />GitHub</span>
            </a>
          </motion.div>

          {/* CTA buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => handleScroll('#projects')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-mint text-mint font-mono text-sm hover:bg-mint/10 transition-all duration-300 rounded-sm"
              style={{ cursor: 'none' }}
            >
              Lihat Proyek
            </button>
            <a
              href="/CV-Aldi-Wijaya.pdf"
              download
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-slate-light font-body text-sm hover:text-mint transition-colors border border-transparent hover:border-mint/20 rounded-sm"
              style={{ cursor: 'none' }}
            >
              ↓ Download CV
            </a>
          </motion.div>
        </motion.div>

        {/* Right — terminal mockup */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: EASE_CURVE }}
          className="hidden lg:block"
        >
          <div className="w-80 bg-[#112240] rounded-lg border border-mint-border overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(100,255,218,0.1)]">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              <span className="ml-2 font-mono text-xs text-slate/60">aldi@portfolio:~</span>
            </div>
            <div className="p-5">
              <TerminalTyper />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-12 hidden lg:flex flex-col items-center gap-4"
      >
        <button
          onClick={() => handleScroll('#about')}
          className="text-slate hover:text-mint transition-colors rotate-90 font-mono text-xs tracking-[0.2em]"
          style={{ cursor: 'none' }}
        >
          scroll
        </button>
        <div className="w-px h-16 bg-gradient-to-b from-slate/40 to-transparent" />
      </motion.div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
      `}</style>
    </section>
  );
}
