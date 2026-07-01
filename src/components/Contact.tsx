import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Link, GitBranch, ArrowUpRight } from 'lucide-react';

const socials = [
  { label: 'Email', value: 'aldiwijaya201205@gmail.com', href: 'mailto:aldiwijaya201205@gmail.com', icon: Mail },
  { label: 'LinkedIn', value: 'linkedin.com/in/aldi-wijaya', href: 'https://linkedin.com/in/aldi-wijaya', icon: Link },
  { label: 'GitHub', value: 'github.com/KenzArz', href: 'https://github.com/KenzArz', icon: GitBranch },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });

  return (
    <section id="contact" ref={ref} className="py-20 px-6 lg:px-24 pb-32">
      <div className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-14"
        >
          <span className="counter-num">06.</span>
          <h2 className="font-display text-2xl font-bold text-white-ish" style={{ fontFamily: 'Syne, sans-serif' }}>
            Kontak
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-mint/20 to-transparent max-w-xs" />
        </motion.div>

        {/* Center-ish but with intentional weight to the left */}
        <div className="grid lg:grid-cols-[2fr_1fr] gap-16 items-start">

          {/* Left — message */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <p className="font-mono text-mint text-sm mb-4">Ada proyek menarik?</p>
            <h3 className="font-display text-4xl sm:text-5xl font-bold text-white-ish leading-tight mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
              Mari ngobrol.
            </h3>
            <p className="font-body text-slate text-base leading-relaxed mb-8 max-w-md">
              Saya terbuka untuk peluang magang, freelance, atau kolaborasi proyek.
              Kalau ada yang menarik untuk dibangun bersama — inbox saya selalu terbuka.
            </p>
            <motion.a
              href="mailto:aldiwijaya201205@gmail.com"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 px-8 py-4 border border-mint text-mint font-mono text-sm hover:bg-mint/10 transition-all duration-300 rounded-sm group"
              style={{ cursor: 'none' }}
            >
              Kirim Email
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </motion.a>
          </motion.div>

          {/* Right — social links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="space-y-3 lg:pt-20"
          >
            {socials.map((s, i) => (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-3 group"
                style={{ cursor: 'none' }}
              >
                <div className="w-8 h-8 border border-[#1d3557] rounded flex items-center justify-center group-hover:border-mint/40 transition-colors duration-200">
                  <s.icon size={14} className="text-slate group-hover:text-mint transition-colors duration-200" />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-slate/40 uppercase">{s.label}</p>
                  <p className="font-body text-sm text-slate group-hover:text-mint transition-colors duration-200 link-underline">
                    {s.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="max-w-5xl mx-auto mt-20 pt-8 border-t border-[#1d3557]"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-slate/40">
            Designed & Built by <span className="text-mint">Aldi Wijaya</span>
          </p>
          <p className="font-mono text-xs text-slate/30">
            React · Tailwind · Framer Motion
          </p>
        </div>
      </motion.div>
    </section>
  );
}
