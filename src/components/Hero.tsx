'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, Variants } from 'framer-motion';
import {
  SiPython,
  SiDotnet,
  SiDocker,
  SiMysql,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { IoLogoTableau } from 'react-icons/io5';
import type { IconType } from 'react-icons';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface FloatingIconProps {
  Icon: IconType;
  x: string;
  y: string;
  delay: number;
  size?: number;
}

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

const ROTATING_TEXTS: string[] = [
  'Data Analyst',
  'ASP.NET Developer',
  'ML Enthusiast',
];

const TYPING_SPEED = 100; // ms per character
const DELETING_SPEED = 60;
const PAUSE_AFTER_TYPED = 1800;
const PAUSE_AFTER_DELETED = 400;

const FLOATING_ICONS: FloatingIconProps[] = [
  { Icon: SiPython, x: '8%', y: '18%', delay: 0, size: 28 },
  { Icon: SiDotnet, x: '88%', y: '15%', delay: 0.8, size: 30 },
  { Icon: SiDocker, x: '5%', y: '72%', delay: 1.6, size: 26 },
  { Icon: SiMysql, x: '90%', y: '68%', delay: 2.4, size: 28 },
  { Icon: IoLogoTableau, x: '14%', y: '48%', delay: 3.2, size: 24 },
  { Icon: FaJava, x: '85%', y: '42%', delay: 4.0, size: 24 },
];

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const scaleFade: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

/* ------------------------------------------------------------------ */
/*  useTypingEffect hook                                               */
/* ------------------------------------------------------------------ */

function useTypingEffect(texts: string[]) {
  const [textIndex, setTextIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const currentFull = texts[textIndex];

    if (!isDeleting) {
      // Typing
      if (displayed.length < currentFull.length) {
        return setTimeout(
          () => setDisplayed(currentFull.slice(0, displayed.length + 1)),
          TYPING_SPEED,
        );
      }
      // Finished typing — pause then start deleting
      return setTimeout(() => setIsDeleting(true), PAUSE_AFTER_TYPED);
    }

    // Deleting
    if (displayed.length > 0) {
      return setTimeout(
        () => setDisplayed(currentFull.slice(0, displayed.length - 1)),
        DELETING_SPEED,
      );
    }

    // Finished deleting — move to next word
    setIsDeleting(false);
    setTextIndex((prev) => (prev + 1) % texts.length);
    return setTimeout(() => {}, PAUSE_AFTER_DELETED);
  }, [displayed, isDeleting, textIndex, texts]);

  useEffect(() => {
    const timer = tick();
    return () => clearTimeout(timer);
  }, [tick]);

  return displayed;
}

/* ------------------------------------------------------------------ */
/*  Sub-components                                                     */
/* ------------------------------------------------------------------ */

function FloatingIcon({ Icon, x, y, delay, size = 26 }: FloatingIconProps) {
  return (
    <motion.div
      className="absolute hidden md:flex items-center justify-center text-slate-500/40 hover:text-cyan-400/70 transition-colors duration-500 cursor-default"
      style={{ left: x, top: y }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 + delay * 0.3, duration: 0.6, ease: 'backOut' }}
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{
          duration: 4 + delay * 0.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay * 0.4,
        }}
      >
        <Icon size={size} />
      </motion.div>
    </motion.div>
  );
}

function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.5, duration: 1 }}
    >
      <span className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
        Scroll
      </span>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-slate-500"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero component                                                     */
/* ------------------------------------------------------------------ */

export default function Hero() {
  const typedText = useTypingEffect(ROTATING_TEXTS);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#060611]"
    >
      {/* ---- Background gradient orbs ---- */}
      <motion.div
        className="absolute -top-32 -left-32 w-[420px] h-[420px] md:w-[600px] md:h-[600px] rounded-full bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-transparent blur-[120px]"
        animate={{ scale: [1, 1.15, 1], x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-40 -right-40 w-[380px] h-[380px] md:w-[550px] md:h-[550px] rounded-full bg-gradient-to-tl from-cyan-500/20 via-blue-500/15 to-transparent blur-[120px]"
        animate={{ scale: [1, 1.2, 1], x: [0, -25, 0], y: [0, 25, 0] }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />

      {/* ---- Particle dots grid ---- */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(circle, #94a3b8 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* ---- Floating tech icons ---- */}
      {FLOATING_ICONS.map(({ Icon, x, y, delay, size }) => (
        <FloatingIcon
          key={`${x}-${y}`}
          Icon={Icon}
          x={x}
          y={y}
          delay={delay}
          size={size}
        />
      ))}

      {/* ---- Main content ---- */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={scaleFade} className="mb-8 inline-block">
          <span className="relative inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-medium tracking-wide text-slate-300 ring-1 ring-white/10 backdrop-blur-md bg-white/[0.04]">
            <span className="absolute inset-0 rounded-full p-px bg-gradient-to-r from-blue-500/40 via-purple-500/30 to-cyan-500/40 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude]" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Welcome to my portfolio
          </span>
        </motion.div>

        {/* Heading */}
        <motion.div variants={fadeUp}>
          <p className="text-lg md:text-xl text-slate-400 mb-3 font-light">
            Hi, I&rsquo;m
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-500 bg-clip-text text-transparent">
            Avishekh Raj
          </h1>
        </motion.div>

        {/* Typing subtitle */}
        <motion.div
          variants={fadeUp}
          className="mt-6 h-10 flex items-center justify-center"
        >
          <span className="text-xl md:text-2xl font-semibold text-slate-200">
            {typedText}
          </span>
          <span className="ml-0.5 inline-block w-[3px] h-7 bg-cyan-400 animate-[blink_1s_steps(2)_infinite]" />
        </motion.div>

        {/* Description */}
        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-2xl mx-auto text-base md:text-lg leading-relaxed text-slate-400"
        >
          Passionate about turning raw data into actionable insights, building
          robust web applications, and exploring the frontiers of machine
          learning. Let&rsquo;s create something extraordinary together.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          {/* View Projects */}
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-shadow hover:shadow-blue-500/40"
          >
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 blur-lg transition-opacity group-hover:opacity-50" />
            <span className="relative">View Projects</span>
          </motion.a>

          {/* Download Resume */}
          <motion.a
            href="/Avishekh_Raj_Resume.pdf"
            download="Avishekh_Raj_Resume.pdf"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-slate-200 transition-colors hover:text-white"
          >
            {/* Gradient border via a pseudo overlay */}
            <span className="absolute inset-0 rounded-full p-px bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude]" />
            {/* Hover fill */}
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600/20 to-purple-600/20 opacity-0 transition-opacity group-hover:opacity-100" />
            <span className="relative">Download Resume</span>
          </motion.a>

          {/* Contact Me */}
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md px-7 py-3 text-sm font-semibold text-slate-300 transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
          >
            Contact Me
          </motion.a>
        </motion.div>
      </motion.div>

      {/* ---- Scroll indicator ---- */}
      <ScrollIndicator />

      {/* ---- Blinking cursor keyframe (injected once) ---- */}
      <style jsx global>{`
        @keyframes blink {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
