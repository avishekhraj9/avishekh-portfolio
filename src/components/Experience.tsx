'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const GFG_GREEN = '#2f8d46';

const topics = ['Data Science Toolkit', 'Data Modeling', 'Machine Learning'];

const techStack = ['Python', 'Excel', 'Google Colab'];

export default function Experience() {
  const { ref: sectionRef, inView: sectionInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const { ref: cardRef, inView: cardInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden px-4 py-24 sm:px-6 md:py-32 lg:px-8"
    >
      {/* Background ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute top-1/3 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full blur-[120px]"
          style={{ background: `${GFG_GREEN}08` }}
        />
        <div className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full bg-emerald-500/[0.02] blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-4xl">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={
            sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
          }
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-16 text-center md:mb-20"
        >
          <h2 className="mb-4 bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-5xl">
            Experience &amp; Training
          </h2>
          <p className="mx-auto max-w-md text-sm text-slate-400/80">
            Professional development and hands-on training
          </p>
        </motion.div>

        {/* Featured Training Card */}
        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          animate={
            cardInView
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 50, scale: 0.97 }
          }
          transition={{
            duration: 0.7,
            delay: 0.15,
            ease: [0.25, 0.46, 0.45, 0.94] as const,
          }}
          className="group relative"
        >
          <div
            className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03] p-8 backdrop-blur-xl
                       transition-all duration-500 hover:border-white/[0.15] hover:bg-white/[0.06]
                       sm:p-10 md:p-12"
          >
            {/* Top decorative gradient line */}
            <div
              className="absolute top-0 left-0 h-[3px] w-full opacity-70 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background: `linear-gradient(to right, transparent, ${GFG_GREEN}, ${GFG_GREEN}88, transparent)`,
              }}
            />

            {/* Hover glow overlay */}
            <div
              className="pointer-events-none absolute -top-20 left-1/2 h-40 w-[80%] -translate-x-1/2 rounded-full opacity-0 blur-[80px] transition-opacity duration-700 group-hover:opacity-100"
              style={{ background: `${GFG_GREEN}15` }}
            />

            {/* Header */}
            <div className="relative mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                {/* GFG Logo Icon */}
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
                  style={{
                    background: `linear-gradient(135deg, ${GFG_GREEN}22, ${GFG_GREEN}11)`,
                    border: `1px solid ${GFG_GREEN}33`,
                  }}
                >
                  <span
                    className="text-2xl font-black"
                    style={{ color: GFG_GREEN }}
                  >
                    G
                  </span>
                </div>

                <div>
                  <span
                    className="mb-1 inline-block text-xs font-semibold uppercase tracking-widest"
                    style={{ color: GFG_GREEN }}
                  >
                    Training Program
                  </span>
                  <h3 className="text-2xl font-bold leading-tight text-white md:text-3xl">
                    GeeksforGeeks Training
                  </h3>
                </div>
              </div>
            </div>

            {/* Focus Area */}
            <div className="relative mb-8">
              <p className="mb-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                Focus Area
              </p>
              <p
                className="text-lg font-semibold md:text-xl"
                style={{ color: '#a7f3d0' }}
              >
                Machine Learning &amp; Data Science
              </p>
            </div>

            {/* Topics */}
            <div className="relative mb-8">
              <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                Topics Covered
              </p>
              <div className="flex flex-wrap gap-2.5">
                {topics.map((topic, i) => (
                  <motion.span
                    key={topic}
                    initial={{ opacity: 0, y: 10 }}
                    animate={
                      cardInView
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 10 }
                    }
                    transition={{
                      duration: 0.4,
                      delay: 0.3 + i * 0.1,
                      ease: 'easeOut',
                    }}
                    className="rounded-full border px-4 py-2 text-sm font-medium text-white/90 transition-all duration-300 hover:bg-white/[0.08]"
                    style={{
                      borderColor: `${GFG_GREEN}40`,
                      background: `${GFG_GREEN}10`,
                    }}
                  >
                    {topic}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="mb-8 h-px w-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

            {/* Tech Stack */}
            <div className="relative">
              <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                Technologies Used
              </p>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech, i) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={
                      cardInView
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0.8 }
                    }
                    transition={{
                      duration: 0.3,
                      delay: 0.5 + i * 0.08,
                      ease: 'easeOut',
                    }}
                    className="rounded-lg border border-white/[0.06] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors duration-300 hover:border-white/[0.12] hover:text-white"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
