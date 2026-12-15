'use client';

import { useEffect, useState } from 'react';
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';

const links = ['Home', 'Projects', 'Skills', 'Experience', 'Training', 'Education'];

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    const update = () => {
      const current = Array.from(sections).filter(section =>
        section.getBoundingClientRect().top <= window.innerHeight * 0.4
      ).at(-1);
      setActive(current?.id ?? 'home');
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('keydown', escape);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('keydown', escape);
    };
  }, []);

  return (
    <header className="topbar">
      {open && <button className="scrim" aria-label="Dismiss navigation" onClick={() => setOpen(false)} />}
      <nav id="navigation" className="glass links" data-open={open} aria-label="Main">
        {links.map(label => {
          const id = label.toLowerCase();
          return <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
            onClick={() => setOpen(false)}>{label}</a>;
        })}
      </nav>
      <a className="glass talk" href="#contact" onClick={() => setOpen(false)}>Let’s talk <FiArrowUpRight /></a>
      <button className="glass menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
        {open ? <FiX /> : <FiMenu />}
      </button>
    </header>
  );
}
