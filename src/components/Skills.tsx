import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const hardSkills = [
  { name: 'Node.js / Express', level: 85, primary: true },
  { name: 'MySQL / MongoDB', level: 82, primary: true },
  { name: 'JavaScript', level: 80, primary: true },
  { name: 'React', level: 72, primary: false },
  { name: 'PHP', level: 70, primary: false },
  { name: 'Java', level: 68, primary: false },
  { name: 'REST API Design', level: 83, primary: true },
  { name: 'Python / C++', level: 55, primary: false },
];

const softSkills = [
  'Teamwork & Time Management',
  'Problem Solving',
  'Critical Thinking',
  'Teaching & Mentoring',
];

const tools = [
  'VS Code', 'Git', 'GitHub', 'Wokwi',
  'NetBeans', 'SceneBuilder', 'Arduino IDE',
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });

  return (
    <section id="skills" ref={ref} className="py-20 px-6 lg:px-24">
      <div className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-14"
        >
          <span className="counter-num">05.</span>
          <h2 className="font-display text-2xl font-bold text-white-ish" style={{ fontFamily: 'Syne, sans-serif' }}>
            Skill
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-mint/20 to-transparent max-w-xs" />
        </motion.div>

        {/* Asymmetric: hard skills left (bigger), soft+tools right */}
        <div className="grid lg:grid-cols-[3fr_2fr] gap-12">

          {/* Hard Skills — custom progress bars */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="font-mono text-xs text-slate/50 uppercase tracking-widest mb-6">Hard Skills</p>
            <div className="space-y-5">
              {hardSkills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.07 }}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`font-body text-sm ${skill.primary ? 'text-slate-light font-medium' : 'text-slate'}`}
                      style={{ fontSize: skill.primary ? '0.9rem' : '0.8rem' }}
                    >
                      {skill.name}
                    </span>
                    <span className="font-mono text-[10px] text-slate/40">{skill.level}%</span>
                  </div>
                  <div className="h-[3px] bg-[#1d3557] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1, delay: 0.3 + i * 0.07, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{
                        background: skill.primary
                          ? 'linear-gradient(90deg, rgba(100,255,218,0.5), #64ffda)'
                          : 'linear-gradient(90deg, rgba(168,178,216,0.3), rgba(168,178,216,0.6))',
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="space-y-8"
          >
            {/* Soft Skills */}
            <div>
              <p className="font-mono text-xs text-slate/50 uppercase tracking-widest mb-4">Soft Skills</p>
              <ul className="space-y-2">
                {softSkills.map((s, i) => (
                  <motion.li
                    key={s}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                    className="flex items-center gap-2 text-slate text-sm"
                  >
                    <span className="text-mint text-[10px]">▸</span>
                    {s}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Tools */}
            <div>
              <p className="font-mono text-xs text-slate/50 uppercase tracking-widest mb-4">Tools</p>
              <div className="flex flex-wrap gap-2">
                {tools.map((t, i) => (
                  <motion.span
                    key={t}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.35, delay: 0.4 + i * 0.06 }}
                    className="font-mono text-[11px] text-slate border border-[#1d3557] px-3 py-1.5 rounded-sm hover:border-mint/30 hover:text-mint transition-colors duration-200"
                    style={{ cursor: 'none' }}
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
