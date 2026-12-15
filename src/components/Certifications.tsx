'use client';

import { motion, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCertificate } from 'react-icons/fa';

interface Certification {
  name: string;
  issuer: string;
  gradient: string;
  glowColor: string;
}

const certifications: Certification[] = [
  {
    name: 'C# in 6 Hours: From Beginner to Pro!',
    issuer: 'Udemy · Aug 2026',
    gradient: 'from-violet-500 to-purple-600',
    glowColor: 'hover:shadow-violet-500/20',
  },
  {
    name: 'Foundational C# with Microsoft',
    issuer: 'freeCodeCamp · Jul 2026',
    gradient: 'from-cyan-500 to-blue-600',
    glowColor: 'hover:shadow-cyan-500/20',
  },
  {
    name: 'R Programming',
    issuer: 'Coursera',
    gradient: 'from-cyan-500 to-blue-600',
    glowColor: 'hover:shadow-cyan-500/20',
  },
  {
    name: 'Data Visualization with Tableau',
    issuer: 'Coursera',
    gradient: 'from-violet-500 to-purple-600',
    glowColor: 'hover:shadow-violet-500/20',
  },
  {
    name: 'Building Applications using ASP.NET MVC5',
    issuer: 'Microsoft',
    gradient: 'from-emerald-500 to-teal-600',
    glowColor: 'hover:shadow-emerald-500/20',
  },
  {
    name: 'Java Certification',
    issuer: 'HackerRank',
    gradient: 'from-amber-500 to-orange-600',
    glowColor: 'hover:shadow-amber-500/20',
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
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

export default function Certifications() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="certifications"
      className="relative py-24 px-6 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[700px] rounded-full bg-cyan-600/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl" ref={ref}>
        {/* Section Heading */}
        <motion.div
          className="mb-16 text-center"
          variants={headingVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.span className="mb-3 inline-block text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
            Credentials
          </motion.span>
          <h2 className="text-4xl font-bold sm:text-5xl">
            <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600" />
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className={`group relative panel rounded-2xl border border-white/[0.06] bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-500 ${cert.glowColor} hover:shadow-2xl hover:-translate-y-1 hover:border-white/[0.12]`}
            >
              {/* Gradient accent — left border */}
              <div
                className={`absolute left-0 top-4 bottom-4 w-[3px] rounded-full bg-gradient-to-b ${cert.gradient} opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
              />

              {/* Icon */}
              <div
                className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${cert.gradient} shadow-lg`}
              >
                <FaCertificate className="text-xl text-white" />
              </div>

              {/* Content */}
              <h3 className="mb-1.5 text-base font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-white/95">
                {cert.name}
              </h3>
              <p className="text-sm text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
                {cert.issuer}
              </p>

              {/* Hover glow overlay */}
              <div
                className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${cert.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-[0.04]`}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
