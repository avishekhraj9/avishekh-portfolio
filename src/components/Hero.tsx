'use client';

import { useEffect, useState } from 'react';
import { FiArrowDown, FiArrowUpRight, FiDownload, FiInstagram, FiMail, FiMapPin, FiPause, FiPlay } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import AlpineMotion from './AlpineMotion';
import QuickMenu from './QuickMenu';
import { profile } from '@/profile';

const localTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit',
});

function HyderabadTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => setTime(localTime.format(new Date()));
    update();
    const interval = window.setInterval(update, 10000);
    return () => window.clearInterval(interval);
  }, []);
  return <span className="city-time">{time} IST</span>;
}

export default function Hero() {
  const [paused, setPaused] = useState(false);
  const motionLabel = paused ? 'Play animation' : 'Pause animation';
  return (
    <section id="home" className="intro" data-paused={paused}>
      <div className="landscape" aria-hidden="true" />
      <AlpineMotion />
      <div className="intro-copy">
        <p className="place glass"><FiMapPin /> Hyderabad, India <HyderabadTime /></p>
        <h1>{profile.name}</h1>
        <p className="role">{profile.headline}</p>
        <p className="summary">I build APIs with C# and ASP.NET Core. I’m pursuing an M.Tech in Computer Science at IIT Patna and travel whenever I can.</p>
        <div className="actions">
          <a href="#projects" className="primary">View projects <FiArrowUpRight /></a>
          <a href="/Avishekh_Raj_Resume.pdf" download className="glass">Resume <FiDownload /></a>
        </div>
      </div>
      <div className="intro-base">
        <div className="socials">
          <a className="glass" href={profile.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
          <a className="glass" href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
          <a className="glass" href={profile.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer"><FiInstagram /></a>
          <a className="glass" href={`mailto:${profile.email}`} aria-label="Email Avishekh"><FiMail /></a>
        </div>
        <a href="#projects" className="explore">Scroll to explore <FiArrowDown /></a>
        <div className="intro-tools">
          <button className="glass motion-toggle" aria-label={motionLabel} title={motionLabel}
            onClick={() => setPaused(value => !value)}>
            {paused ? <FiPlay /> : <FiPause />}
          </button>
          <QuickMenu />
        </div>
      </div>
    </section>
  );
}
