import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Tentang', href: '#about' },
  { label: 'Pendidikan', href: '#education' },
  { label: 'Pengalaman', href: '#experience' },
  { label: 'Proyek', href: '#projects' },
  { label: 'Skill', href: '#skills' },
  { label: 'Kontak', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setIsOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0a192f]/90 backdrop-blur-sm shadow-[0_2px_20px_rgba(0,0,0,0.4)]' : ''
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); handleNav('#hero'); }}
          className="font-mono text-mint text-sm tracking-wider hover:opacity-70 transition-opacity"
          style={{ cursor: 'none' }}
        >
          aldi<span className="text-slate-light">.</span>dev
        </a>

        {/* Desktop */}
        <ol className="hidden md:flex items-center gap-1 list-none">
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                className="px-3 py-2 text-sm font-body text-slate hover:text-mint transition-colors group relative"
                style={{ cursor: 'none' }}
              >
                <span className="font-mono text-mint text-[11px] mr-1">0{i + 1}.</span>
                <span className="link-underline">{link.label}</span>
              </a>
            </li>
          ))}
        </ol>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-mint p-2"
          aria-label="Toggle menu"
          style={{ cursor: 'none' }}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#112240] border-t border-mint-border px-6 py-6"
          >
            <ol className="list-none space-y-4">
              {navLinks.map((link, i) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                    className="flex items-center gap-3 text-slate-light hover:text-mint transition-colors"
                    style={{ cursor: 'none' }}
                  >
                    <span className="font-mono text-mint text-xs">0{i + 1}.</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ol>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
