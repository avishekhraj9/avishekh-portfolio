'use client';

import { motion, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { IconType } from 'react-icons';
import {
  SiHtml5,
  SiDotnet,
  SiMysql,
  SiDocker,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { IoLogoTableau } from 'react-icons/io5';
import { HiUserGroup } from 'react-icons/hi2';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface SkillCategory {
  title: string;
  icon: IconType;
  color: string; // Tailwind gradient classes for the icon
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    icon: FaJava,
    color: 'from-blue-400 to-blue-600',
    skills: ['C#', 'SQL', 'TypeScript', 'Python', 'Java', 'R'],
  },
  {
    title: 'Frontend',
    icon: SiHtml5,
    color: 'from-cyan-400 to-cyan-600',
    skills: ['Angular', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    title: 'Backend & ASP.NET',
    icon: SiDotnet,
    color: 'from-purple-400 to-purple-600',
    skills: ['.NET 8', 'ASP.NET Core', 'REST APIs', 'ASP.NET Web API', 'ASP.NET MVC', 'LINQ'],
  },
  {
    title: 'Data Science & Analytics',
    icon: IoLogoTableau,
    color: 'from-pink-400 to-pink-600',
    skills: [
      'Tableau',
      'Machine Learning',
      'Data Modeling',
      'Data Visualization',
      'Excel',
      'Google Colab',
      'RStudio',
    ],
  },
  {
    title: 'Database',
    icon: SiMysql,
    color: 'from-amber-400 to-amber-600',
    skills: ['SQL Server', 'MySQL', 'Entity Framework Core', 'ADO.NET', 'Query Optimization'],
  },
  {
    title: 'Cloud, Tools & Testing',
    icon: SiDocker,
    color: 'from-green-400 to-green-600',
    skills: ['Microsoft Azure', 'Postman', 'Git', 'Linux', 'Docker', 'xUnit', 'Moq'],
  },
  {
    title: 'Soft Skills',
    icon: HiUserGroup,
    color: 'from-rose-400 to-rose-600',
    skills: ['Problem Solving', 'Teamwork', 'Adaptability', 'Project Management'],
  },
];

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

/* ------------------------------------------------------------------ */
/*  Skill Badge                                                        */
/* ------------------------------------------------------------------ */

function SkillBadge({ name }: { name: string }) {
  return (
    <motion.span
      whileHover={{ scale: 1.08, borderColor: 'rgba(255,255,255,0.25)' }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300 transition-colors hover:border-white/25 hover:text-white"
    >
      {name}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/*  Category Card                                                      */
/* ------------------------------------------------------------------ */

function CategoryCard({ category }: { category: SkillCategory }) {
  const Icon = category.icon;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group relative flex flex-col gap-5 panel rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:shadow-[0_0_30px_-5px_rgba(255,255,255,0.06)]"
    >
      {/* Subtle glow on hover */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div
          className={`absolute -inset-px rounded-2xl bg-gradient-to-br ${category.color} opacity-[0.07]`}
        />
      </div>

      {/* Icon + Title */}
      <div className="relative flex items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${category.color} shadow-lg`}
        >
          <Icon className="h-5 w-5 text-white" />
        </div>
        <h3 className="font-sans text-lg font-semibold text-white">
          {category.title}
        </h3>
      </div>

      {/* Skills */}
      <div className="relative flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <SkillBadge key={skill} name={skill} />
        ))}
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Skills Section                                                     */
/* ------------------------------------------------------------------ */

export default function Skills() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="skills"
      className="relative overflow-hidden px-6 py-24 sm:px-12 md:px-20 lg:py-32"
    >
      {/* Background ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-purple-500/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-16 text-center"
        >
          <h2 className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl lg:text-5xl">
            Skills &amp; Technologies
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-400 sm:text-lg">
            A comprehensive toolkit spanning languages, frameworks, data science, and
            beyond.
          </p>
        </motion.div>

        {/* Category grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillCategories.map((category) => (
            <CategoryCard key={category.title} category={category} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
