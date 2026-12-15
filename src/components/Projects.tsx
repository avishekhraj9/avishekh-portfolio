'use client';

import { useState, useRef, MouseEvent } from 'react';
import { motion, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub } from 'react-icons/fa';

/* ------------------------------------------------------------------ */
/*  Project data                                                       */
/* ------------------------------------------------------------------ */

interface Project {
  title: string;
  description: string;
  tech: string[];
  accent: {
    name: string;
    gradient: string;
    border: string;
    text: string;
    glow: string;
    badge: string;
    badgeText: string;
    hoverBorderColor: string;
    hoverTextColor: string;
    hoverGlowColor: string;
  };
  github: string;
  category: 'Applications' | 'Data & ML';
  notes: string[];
}

const projects: Project[] = [
  {
    title: 'RetailPulse',
    category: 'Applications',
    notes: [
      'Orders keep their history because the database blocks deletion of products referenced by past orders.',
      'The MVC portal and REST API share the same business rules. I test those rules with xUnit and Moq.',
      'EF Core handles data access for everyday operations, while ADO.NET runs reporting queries.',
    ],
    description:
      'Built a .NET 8 platform for order and inventory analytics. The API, business rules and SQL Server data access live in separate layers using Clean Architecture.',
    tech: ['C#', 'ASP.NET Core', 'EF Core', 'ADO.NET', 'SQL Server'],
    accent: {
      name: 'rose',
      gradient: 'from-rose-500 to-pink-300',
      border: 'border-rose-500/40',
      text: 'text-rose-400',
      glow: 'shadow-rose-500/20',
      badge: 'border-rose-500/30 bg-rose-500/5',
      badgeText: 'text-rose-300',
      hoverBorderColor: 'rgba(244,63,94,0.4)',
      hoverTextColor: 'rgb(251,113,133)',
      hoverGlowColor: '0 4px 14px rgba(244,63,94,0.2)',
    },
    github: 'https://github.com/avishekhraj9/RetailPulse',
  },
  {
    title: 'COVID-19 Dashboard',
    category: 'Data & ML',
    notes: [
      'Tableau parameters let visitors change the view without editing the underlying spreadsheet.',
      'The dashboard brings multiple charts together so visitors can compare patterns in the same dataset.',
    ],
    description:
      'Built an interactive COVID-19 analysis dashboard using Tableau with multiple visualizations and parameterized datasets for data insights.',
    tech: ['Tableau', 'Excel'],
    accent: {
      name: 'cyan',
      gradient: 'from-cyan-500 to-cyan-300',
      border: 'border-cyan-500/40',
      text: 'text-cyan-400',
      glow: 'shadow-cyan-500/20',
      badge: 'border-cyan-500/30 bg-cyan-500/5',
      badgeText: 'text-cyan-300',
      hoverBorderColor: 'rgba(6,182,212,0.4)',
      hoverTextColor: 'rgb(34,211,238)',
      hoverGlowColor: '0 4px 14px rgba(6,182,212,0.2)',
    },
    github: 'https://github.com/Avishekhraj9',
  },
  {
    title: 'Stock Prediction System',
    category: 'Data & ML',
    notes: [
      'I prepared historical prices in a Python notebook and trained an LSTM model on the sequence.',
      'I plotted the predictions in Google Colab to examine the model’s output over time.',
    ],
    description:
      'Developed a stock price prediction system using LSTM in Python on Google Colab with preprocessing, model training, and prediction visualization.',
    tech: ['Python', 'Machine Learning', 'LSTM', 'Google Colab'],
    accent: {
      name: 'purple',
      gradient: 'from-purple-500 to-purple-300',
      border: 'border-purple-500/40',
      text: 'text-purple-400',
      glow: 'shadow-purple-500/20',
      badge: 'border-purple-500/30 bg-purple-500/5',
      badgeText: 'text-purple-300',
      hoverBorderColor: 'rgba(168,85,247,0.4)',
      hoverTextColor: 'rgb(192,132,252)',
      hoverGlowColor: '0 4px 14px rgba(168,85,247,0.2)',
    },
    github: 'https://github.com/Avishekhraj9',
  },
  {
    title: 'Food Ordering Application',
    category: 'Applications',
    notes: [
      'A console menu lets customers choose items and review the cart before checkout.',
      'The program totals the bill and calculates the change due from the amount paid.',
    ],
    description:
      'Created a Java console-based food ordering application with cart management, billing, and change calculation system.',
    tech: ['Java'],
    accent: {
      name: 'blue',
      gradient: 'from-blue-500 to-blue-300',
      border: 'border-blue-500/40',
      text: 'text-blue-400',
      glow: 'shadow-blue-500/20',
      badge: 'border-blue-500/30 bg-blue-500/5',
      badgeText: 'text-blue-300',
      hoverBorderColor: 'rgba(59,130,246,0.4)',
      hoverTextColor: 'rgb(96,165,250)',
      hoverGlowColor: '0 4px 14px rgba(59,130,246,0.2)',
    },
    github: 'https://github.com/avishekhraj9/food-ordering-in-java.',
  },
];

/* ------------------------------------------------------------------ */
/*  Section heading animation variants                                 */
/* ------------------------------------------------------------------ */

const headingVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: i * 0.15,
    },
  }),
};

/* ------------------------------------------------------------------ */
/*  ProjectCard — individual card with 3D tilt                         */
/* ------------------------------------------------------------------ */

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    // Subtle tilt: max ~4 degrees
    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const number = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      ref={cardRef}
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transformStyle: 'preserve-3d',
      }}
      className={`
        group relative overflow-hidden panel rounded-2xl
        border border-white/[0.06] bg-white/[0.03] backdrop-blur-xl
        transition-all duration-300 ease-out
        ${isHovered ? `translate-y-[-4px] ${project.accent.border} shadow-lg ${project.accent.glow}` : 'shadow-none'}
      `}
    >
      {/* ---------- gradient accent bar ---------- */}
      <div
        className={`h-[3px] w-full bg-gradient-to-r ${project.accent.gradient} opacity-80 transition-opacity duration-300 group-hover:opacity-100`}
      />

      {/* ---------- hover gradient overlay ---------- */}
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-[0.04]`}
      />

      {/* ---------- content ---------- */}
      <div className="relative z-10 flex flex-col gap-5 p-7">
        {/* number + title */}
        <div>
          <span
            className={`mb-2 inline-block font-mono text-xs font-medium tracking-widest ${project.accent.text} opacity-70`}
          >
            {number}
          </span>
          <h3 className="text-xl font-bold text-white">{project.title}</h3>
        </div>

        {/* description */}
        <p className="leading-relaxed text-slate-400">{project.description}</p>

        {/* tech badges */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className={`rounded-full border px-3 py-1 text-xs font-medium ${project.accent.badge} ${project.accent.badgeText}`}
            >
              {t}
            </span>
          ))}
        </div>

        {project.notes && (
          <details className="implementation">
            <summary>How it works</summary>
            <ul className="list-disc pl-5 mt-3 space-y-3 text-sm text-slate-200">
              {project.notes.map(note => <li key={note}>{note}</li>)}
            </ul>
          </details>
        )}

        {/* github button */}
        <div className="mt-auto pt-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setBtnHovered(true)}
            onMouseLeave={() => setBtnHovered(false)}
            className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-all duration-300"
            style={{
              borderColor: btnHovered
                ? project.accent.hoverBorderColor
                : 'rgba(255,255,255,0.1)',
              color: btnHovered
                ? project.accent.hoverTextColor
                : 'rgb(203,213,225)',
              boxShadow: btnHovered
                ? project.accent.hoverGlowColor
                : 'none',
            }}
          >
            <FaGithub className="text-base" />
            {project.github.endsWith('/Avishekhraj9') ? 'GitHub Profile' : 'View on GitHub'}
          </a>
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Projects — main section                                            */
/* ------------------------------------------------------------------ */

const filters = ['All', 'Applications', 'Data & ML'] as const;

export default function Projects() {
  const [filter, setFilter] = useState<typeof filters[number]>('All');
  const visible = projects.filter(p => filter === 'All' || p.category === filter);
  const [headingRef, headingInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="projects"
      className="relative py-24 px-6 sm:px-12 lg:px-24"
    >
      {/* subtle background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-purple-500/[0.04] blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">
        {/* ---------- section heading ---------- */}
        <motion.div
          ref={headingRef}
          variants={headingVariants}
          initial="hidden"
          animate={headingInView ? 'visible' : 'hidden'}
          className="mb-7 text-center"
        >
          <h2 className="inline-block bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
            Featured Projects
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-slate-500">
            From a .NET inventory platform to interactive dashboards and forecasting models.
          </p>
        </motion.div>

        <div className="glass filters" role="group" aria-label="Filter projects">
          {filters.map(label => (
            <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>
              {label}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{visible.length} projects shown</p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {visible.map(project => (
            <ProjectCard key={project.title} project={project} index={projects.indexOf(project)} />
          ))}
        </div>
      </div>
    </section>
  );
}
