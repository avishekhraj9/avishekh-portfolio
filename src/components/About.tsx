'use client';

import { motion, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  SiPython,
  SiDotnet,
  SiDocker,
  SiPostman,
} from 'react-icons/si';
import { IoLogoTableau } from 'react-icons/io5';
import { HiOutlineCpuChip } from 'react-icons/hi2';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const skills = [
  { label: 'Data Science', icon: SiPython, color: '#3776AB' },
  { label: 'ASP.NET MVC5', icon: SiDotnet, color: '#512BD4' },
  { label: 'Machine Learning', icon: HiOutlineCpuChip, color: '#10B981' },
  { label: 'Docker & DevOps', icon: SiDocker, color: '#2496ED' },
  { label: 'API Development', icon: SiPostman, color: '#FF6C37' },
  { label: 'Tableau Dashboards', icon: IoLogoTableau, color: '#E97627' },
];

const codeLines = [
  { tokens: [{ text: 'const ', color: '#C586C0' }, { text: 'avishekh', color: '#4FC1FF' }, { text: ' = {', color: '#D4D4D4' }] },
  { tokens: [{ text: '  role', color: '#9CDCFE' }, { text: ': ', color: '#D4D4D4' }, { text: "'CS Engineering Student'", color: '#CE9178' }, { text: ',', color: '#D4D4D4' }] },
  { tokens: [{ text: '  location', color: '#9CDCFE' }, { text: ': ', color: '#D4D4D4' }, { text: "'Bihar, India'", color: '#CE9178' }, { text: ',', color: '#D4D4D4' }] },
  { tokens: [{ text: '  interests', color: '#9CDCFE' }, { text: ': [', color: '#D4D4D4' }] },
  { tokens: [{ text: "    'Data Science'", color: '#CE9178' }, { text: ',', color: '#D4D4D4' }] },
  { tokens: [{ text: "    'ML'", color: '#CE9178' }, { text: ',', color: '#D4D4D4' }] },
  { tokens: [{ text: "    'ASP.NET'", color: '#CE9178' }, { text: ',', color: '#D4D4D4' }] },
  { tokens: [{ text: "    'Cloud'", color: '#CE9178' }] },
  { tokens: [{ text: '  ]', color: '#D4D4D4' }, { text: ',', color: '#D4D4D4' }] },
  { tokens: [{ text: '  currentFocus', color: '#9CDCFE' }, { text: ': ', color: '#D4D4D4' }, { text: "'Building scalable apps'", color: '#CE9178' }, { text: ',', color: '#D4D4D4' }] },
  { tokens: [{ text: '  funFact', color: '#9CDCFE' }, { text: ': ', color: '#D4D4D4' }, { text: "'I love turning data into insights'", color: '#CE9178' }] },
  { tokens: [{ text: '};', color: '#D4D4D4' }] },
];

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/* ------------------------------------------------------------------ */
/*  Sub-components                                                     */
/* ------------------------------------------------------------------ */

function CodeEditor() {
  return (
    <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] shadow-2xl shadow-blue-500/5">
      {/* Gradient border glow */}
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-blue-500/30 via-purple-500/20 to-blue-500/10 -z-10 blur-[1px]" />

      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#1E1E1E] border-b border-white/[0.06]">
        <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
        <span className="w-3 h-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 text-xs text-zinc-500 font-mono">about.ts</span>
      </div>

      {/* Code body */}
      <div className="bg-[#1E1E1E]/95 backdrop-blur-sm px-5 py-5 font-mono text-[13px] leading-6 overflow-x-auto">
        {codeLines.map((line, i) => (
          <div key={i} className="flex">
            <span className="inline-block w-7 text-right mr-4 text-zinc-600 select-none text-xs">
              {i + 1}
            </span>
            <span>
              {line.tokens.map((token, j) => (
                <span key={j} style={{ color: token.color }}>
                  {token.text}
                </span>
              ))}
            </span>
          </div>
        ))}
        {/* Blinking cursor */}
        <div className="flex">
          <span className="inline-block w-7 text-right mr-4 text-zinc-600 select-none text-xs">
            {codeLines.length + 1}
          </span>
          <span className="inline-block w-[2px] h-4 bg-blue-400 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

interface SkillCardProps {
  label: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
}

function SkillCard({ label, icon: Icon, color }: SkillCardProps) {
  return (
    <motion.div
      variants={cardVariants}
      className="group relative flex items-center gap-3 rounded-xl px-4 py-3
                 bg-white/[0.03] border border-white/[0.06]
                 backdrop-blur-md
                 transition-all duration-300
                 hover:bg-white/[0.06] hover:border-white/[0.12]
                 hover:shadow-lg cursor-default"
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl"
        style={{ backgroundColor: color + '15' }}
      />

      <Icon
        className="text-xl shrink-0 transition-transform duration-300 group-hover:scale-110"
        style={{ color }}
      />
      <span className="text-sm font-medium text-zinc-300 group-hover:text-zinc-100 transition-colors">
        {label}
      </span>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export default function About() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  return (
    <section
      id="about"
      className="relative py-24 px-6 sm:px-10 lg:px-20 overflow-hidden"
    >
      {/* Subtle background radial glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[600px] w-[600px] rounded-full bg-blue-500/[0.04] blur-3xl" />
      </div>

      <motion.div
        ref={ref}
        variants={sectionVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="relative z-10 mx-auto max-w-6xl"
      >
        {/* ---- Section heading ---- */}
        <motion.div variants={fadeUp} className="text-center mb-16">
          <h2 className="inline-block text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="mx-auto mt-4 h-[2px] w-20 rounded-full bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
        </motion.div>

        {/* ---- Two-column layout ---- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left — Code editor card */}
          <motion.div variants={fadeUp}>
            <CodeEditor />
          </motion.div>

          {/* Right — Bio + Skill cards */}
          <div className="flex flex-col gap-8">
            <motion.p
              variants={fadeUp}
              className="text-base sm:text-lg leading-relaxed text-zinc-400"
            >
              I am a Computer Science Engineering student passionate about Data
              Science, ASP.NET development, backend engineering, and machine
              learning. I enjoy building APIs, analyzing data, creating
              dashboards, and developing scalable applications using modern
              technologies. My interests include stock prediction systems, AI
              applications, cloud technologies, and enterprise software
              development.
            </motion.p>

            {/* Skill grid */}
            <motion.div
              variants={sectionVariants}
              className="grid grid-cols-2 sm:grid-cols-3 gap-3"
            >
              {skills.map((skill) => (
                <SkillCard key={skill.label} {...skill} />
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
