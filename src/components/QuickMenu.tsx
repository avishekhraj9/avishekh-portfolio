'use client';

import { useEffect, useRef, useState } from 'react';
import { FiArrowRight, FiArrowUpRight, FiCommand, FiDownload, FiSearch, FiX } from 'react-icons/fi';
import { profile } from '@/profile';

const actions = [
  ...['Home', 'Projects', 'Skills', 'Experience', 'Training', 'Education', 'Certifications', 'Achievements', 'Contact']
    .map(label => ({ label, href: '#' + label.toLowerCase() })),
  { label: 'Download resume', href: '/Avishekh_Raj_Resume.pdf' },
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Instagram', href: profile.instagram },
];

export default function QuickMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [search, setSearch] = useState('');
  const results = actions.filter(({label}) => label.toLowerCase().includes(search.trim().toLowerCase()));

  useEffect(() => {
    const shortcut = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'k') return;
      e.preventDefault();
      const menu = dialog.current;
      if (menu?.open) menu.close();
      else menu?.showModal();
    };
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);

  return (
    <>
      <button className="glass quick" aria-haspopup="dialog" aria-label="Quick menu"
        aria-keyshortcuts="Meta+K Control+K" onClick={() => dialog.current?.showModal()}>
        <FiCommand /> <span>Quick menu</span> <kbd>K</kbd>
      </button>
      <dialog ref={dialog} className="glass palette" aria-label="Quick menu"
        onClose={() => setSearch('')}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        onKeyDown={e => {
          const links = Array.from(e.currentTarget.querySelectorAll('a'));
          if (!links.length) return;
          const index = links.findIndex(item => item === e.target);
          if (e.key === 'Enter' && e.target instanceof HTMLInputElement) links[0].click();
          if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
          e.preventDefault();
          const next = e.key === 'ArrowDown' ? index + 1 : (index <= 0 ? links.length : index) - 1;
          links[next % links.length].focus();
        }}>
        <div>
          <div className="palette-search">
            <FiSearch />
            <input autoFocus type="search" aria-label="Search shortcuts" placeholder="Jump to a section or link…"
              value={search} onChange={e => setSearch(e.target.value)} />
            <button aria-label="Close menu" onClick={() => dialog.current?.close()}><FiX /></button>
          </div>
          <div className="palette-results">
            {results.map(({label, href}) => {
              const external = href.startsWith('https:');
              const download = href.endsWith('.pdf');
              const Icon = external ? FiArrowUpRight : download ? FiDownload : FiArrowRight;
              return <a key={href} href={href} target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined} download={download}
                onClick={() => dialog.current?.close()}>{label}<Icon /></a>;
            })}
            {!results.length && <p role="status" className="p-4">No matches. Try “Projects” or “Resume”.</p>}
          </div>
        </div>
      </dialog>
    </>
  );
}
