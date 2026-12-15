'use client';

import { profile } from '@/profile';

import { motion } from 'framer-motion';
import { FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    href: profile.linkedin,
  },
  {
    icon: FaInstagram,
    label: 'Instagram',
    href: profile.instagram,
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    href: 'https://github.com/Avishekhraj9',
  },
  {
    icon: HiOutlineMail,
    label: 'Email',
    href: 'mailto:avishekrajs9f@gmail.com',
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#0d0d14]">
      {/* Gradient top border */}
      <div className="h-px w-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-16 flex flex-col items-center text-center gap-8">
        {/* Name / Branding */}
        <a
          href="#home"
          className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent tracking-tight"
        >
          Avishekh Raj
        </a>

        {/* Navigation Links */}
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-slate-400 hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Social Icons */}
        <div className="flex gap-5">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.92 }}
                className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/25 hover:bg-white/10 transition-all duration-300"
              >
                <Icon className="w-[18px] h-[18px]" />
              </motion.a>
            );
          })}
        </div>

        {/* Divider */}
        <div className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Copyright & Credits */}
        <div className="space-y-1.5">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Avishekh Raj. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">
            Designed &amp; Developed by Avishekh Raj
          </p>
        </div>
      </div>
    </footer>
  );
}
