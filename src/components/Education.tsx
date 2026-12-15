'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGraduationCap } from 'react-icons/fa';

interface EducationEntry {
  institution: string;
  degree: string;
  score: string;
  scoreLabel: string;
  iconColor: string;
  glowColor: string;
  gradientFrom: string;
  gradientTo: string;
}

const educationData: EducationEntry[] = [
  {
    institution: 'Indian Institute of Technology, Patna',
    degree: 'Master of Technology in Computer Science',
    score: 'Jun 2026 – Present',
    scoreLabel: 'Dates',
    iconColor: '#a78bfa',
    glowColor: 'rgba(167, 139, 250, 0.4)',
    gradientFrom: 'from-violet-400',
    gradientTo: 'to-blue-400',
  },
  {
    institution: 'Lovely Professional University',
    degree: 'Bachelor of Technology in Computer Science · Aug 2022 – Jul 2025',
    score: '8.2',
    scoreLabel: 'CGPA',
    iconColor: '#3b82f6',
    glowColor: 'rgba(59, 130, 246, 0.4)',
    gradientFrom: 'from-blue-500',
    gradientTo: 'to-blue-400',
  },
  {
    institution: 'Government Polytechnic Gaya',
    degree: 'Diploma',
    score: '75%',
    scoreLabel: 'Score',
    iconColor: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.4)',
    gradientFrom: 'from-cyan-500',
    gradientTo: 'to-cyan-400',
  },
  {
    institution: 'GEMS English School',
    degree: 'Matriculation',
    score: '84%',
    scoreLabel: 'Score',
    iconColor: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.4)',
    gradientFrom: 'from-purple-500',
    gradientTo: 'to-purple-400',
  },
];

function TimelineCard({
  entry,
  index,
}: {
  entry: EducationEntry;
  index: number;
}) {
  const isLeft = index % 2 === 0;
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <div
      ref={ref}
      className={`relative flex w-full items-center ${
        isLeft ? 'md:justify-start' : 'md:justify-end'
      } justify-start`}
    >
      {/* Card */}
      <motion.div
        initial={{
          opacity: 0,
          x: isLeft ? -80 : 80,
        }}
        animate={
          inView
            ? { opacity: 1, x: 0 }
            : { opacity: 0, x: isLeft ? -80 : 80 }
        }
        transition={{
          duration: 0.6,
          delay: index * 0.2,
          ease: [0.25, 0.46, 0.45, 0.94] as const,
        }}
        className={`group relative w-full md:w-[calc(50%-2.5rem)] ml-12 md:ml-0 ${
          isLeft ? 'md:mr-auto md:pr-0' : 'md:ml-auto md:pl-0'
        }`}
      >
        <div
          className="relative overflow-hidden panel rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-xl
                     transition-all duration-500 hover:border-white/[0.15] hover:bg-white/[0.06]
                     hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
        >
          {/* Top decorative gradient line */}
          <div
            className={`absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r ${entry.gradientFrom} ${entry.gradientTo} opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
          />

          {/* Icon */}
          <div className="mb-4 flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{
                background: `linear-gradient(135deg, ${entry.iconColor}22, ${entry.iconColor}11)`,
                border: `1px solid ${entry.iconColor}33`,
              }}
            >
              <FaGraduationCap
                className="text-lg"
                style={{ color: entry.iconColor }}
              />
            </div>
            <span
              className="text-xs font-medium uppercase tracking-widest"
              style={{ color: entry.iconColor }}
            >
              {entry.degree === 'Matriculation'
                ? 'School'
                : entry.degree === 'Diploma'
                  ? 'Polytechnic'
                  : 'University'}
            </span>
          </div>

          {/* Institution Name */}
          <h3 className="mb-2 font-sans text-lg font-bold leading-snug text-white">
            {entry.institution}
          </h3>

          {/* Degree */}
          <p className="mb-4 text-sm leading-relaxed text-slate-300/80">
            {entry.degree}
          </p>

          {/* Score */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              {entry.scoreLabel}
            </span>
            <span
              className={`bg-gradient-to-r ${entry.gradientFrom} ${entry.gradientTo} bg-clip-text text-xl font-bold text-transparent`}
            >
              {entry.score}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Timeline Node (positioned on the line) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{
          duration: 0.4,
          delay: index * 0.2 + 0.1,
          ease: 'easeOut',
        }}
        className="absolute left-0 md:left-1/2 z-10 flex -translate-x-1/2 items-center justify-center"
      >
        {/* Outer glow */}
        <div
          className="absolute h-10 w-10 rounded-full blur-md"
          style={{ background: entry.glowColor }}
        />
        {/* Node circle */}
        <div
          className="relative flex h-5 w-5 items-center justify-center rounded-full border-2"
          style={{
            borderColor: entry.iconColor,
            background: `radial-gradient(circle at center, ${entry.iconColor}44, #0a0a0a)`,
          }}
        >
          <div
            className="h-2 w-2 rounded-full"
            style={{ background: entry.iconColor }}
          />
        </div>
      </motion.div>
    </div>
  );
}

export default function Education() {
  const { ref: sectionRef, inView: sectionInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative overflow-hidden px-4 py-24 sm:px-6 md:py-32 lg:px-8"
    >
      {/* Background ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-500/[0.03] blur-[100px]" />
        <div className="absolute bottom-1/4 left-1/3 h-[400px] w-[400px] rounded-full bg-purple-500/[0.03] blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-5xl">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={
            sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
          }
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-16 text-center md:mb-20"
        >
          <h2 className="mb-4 bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-5xl">
            Education
          </h2>
          <p className="mx-auto max-w-md text-sm text-slate-400/80">
            My academic journey and qualifications
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Vertical Line */}
          <div
            className="absolute top-0 left-0 h-full w-[2px] md:left-1/2 md:-translate-x-1/2"
            style={{
              background:
                'linear-gradient(to bottom, transparent, #3b82f6 15%, #06b6d4 50%, #a855f7 85%, transparent)',
            }}
          />

          {/* Subtle line glow */}
          <div
            className="absolute top-0 left-0 h-full w-[2px] blur-sm md:left-1/2 md:-translate-x-1/2"
            style={{
              background:
                'linear-gradient(to bottom, transparent, #3b82f640 15%, #06b6d440 50%, #a855f740 85%, transparent)',
            }}
          />

          {/* Timeline Entries */}
          <div className="flex flex-col gap-12 md:gap-16">
            {educationData.map((entry, index) => (
              <TimelineCard key={entry.institution} entry={entry} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
