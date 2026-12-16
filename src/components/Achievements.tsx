'use client';

import { motion, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaStar } from 'react-icons/fa';
import { HiTrophy, HiCodeBracket } from 'react-icons/hi2';
import type { IconType } from 'react-icons';

interface Achievement {
  title: string;
  emphasis: string;
  icon: IconType;
  gradient: string;
  glowColor: string;
  iconColor: string;
  shadowColor: string;
}

const achievements: Achievement[] = [
  {
    title: 'Java 4-Star',
    emphasis: 'HackerRank',
    icon: FaStar,
    gradient: 'from-amber-400 to-yellow-600',
    glowColor: 'rgba(245, 158, 11, 0.15)',
    iconColor: 'text-amber-400',
    shadowColor: 'hover:shadow-amber-500/25',
  },
  {
    title: "Dean’s Recognition · Top 10%",
    emphasis: 'Lovely Professional University',
    icon: HiTrophy,
    gradient: 'from-violet-400 to-purple-600',
    glowColor: 'rgba(139, 92, 246, 0.15)',
    iconColor: 'text-violet-400',
    shadowColor: 'hover:shadow-violet-500/25',
  },
  {
    title: 'Tech-a-Thon Participant',
    emphasis: 'iNeuron',
    icon: HiCodeBracket,
    gradient: 'from-cyan-400 to-sky-600',
    glowColor: 'rgba(34, 211, 238, 0.15)',
    iconColor: 'text-cyan-400',
    shadowColor: 'hover:shadow-cyan-500/25',
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const headingVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const iconPulse: Variants = {
  hidden: { scale: 0.6, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 200,
      damping: 12,
      delay: 0.2,
    },
  },
};

export default function Achievements() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="achievements"
      className="relative py-24 px-6 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 left-1/4 h-[400px] w-[400px] rounded-full bg-violet-600/5 blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 h-[350px] w-[350px] rounded-full bg-amber-600/5 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-5xl" ref={ref}>
        {/* Section Heading */}
        <motion.div
          className="mb-16 text-center"
          variants={headingVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.span className="mb-3 inline-block text-sm font-medium uppercase tracking-[0.2em] text-violet-400">
            Milestones
          </motion.span>
          <h2 className="text-4xl font-bold sm:text-5xl">
            <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Achievements
            </span>
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-violet-500 to-purple-600" />
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className={`group relative flex flex-col items-center panel rounded-2xl border border-white/[0.06] bg-white/[0.03] px-8 py-10 text-center backdrop-blur-xl transition-all duration-500 ${achievement.shadowColor} hover:shadow-2xl hover:-translate-y-2 hover:border-white/[0.12]`}
              >
                {/* Top gradient accent line */}
                <div
                  className={`absolute inset-x-6 top-0 h-[2px] rounded-full bg-gradient-to-r ${achievement.gradient} opacity-40 transition-opacity duration-300 group-hover:opacity-100`}
                />

                {/* Icon container */}
                <motion.div
                  variants={iconPulse}
                  className={`relative mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${achievement.gradient} shadow-lg`}
                  style={{
                    boxShadow: `0 8px 32px ${achievement.glowColor}`,
                  }}
                >
                  <Icon className="text-3xl text-white" />

                  {/* Neon ring on hover */}
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${achievement.gradient} opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-40`}
                  />
                </motion.div>

                {/* Title */}
                <h3 className="mb-1 text-lg font-semibold text-white">
                  {achievement.title}
                </h3>

                {/* Emphasis / subtitle */}
                <p
                  className={`text-sm font-medium bg-gradient-to-r ${achievement.gradient} bg-clip-text text-transparent`}
                >
                  {achievement.emphasis}
                </p>

                {/* Hover glow overlay */}
                <div
                  className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${achievement.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-[0.04]`}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
