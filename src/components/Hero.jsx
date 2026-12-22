import { useState, useEffect, useContext } from 'react';
import { FiArrowDown, FiArrowDownRight, FiMapPin, FiMail } from 'react-icons/fi';
import { Socials } from './Socials';
import MotionButton from './MotionButton';
import { PageMotion } from '../motion';
import CoderAvatar from './CoderAvatar';
import Twilight from './Twilight';
import './Hero.css';

const localTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit'
});

function Location() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="place">
      <FiMapPin /> Kerala, India <span /> <time>{localTime.format(time)} IST</time>
    </div>
  );
}

export default function Hero() {
  const { paused } = useContext(PageMotion);
  return (
    <section id="hero" className="hero" aria-labelledby="name" data-still={paused}>
      {/* Keep links to the former About section pointing to the introduction. */}
      <span id="about" aria-hidden="true" />
      <Twilight />
      <div className="container hero-main">
        <div className="intro">
          <div className="availability"><span />Available for work</div>
          <h1 id="name">Jishnu MS<span>.</span></h1>
          <h2>Full-stack Developer</h2>
          <div className="bio">
            <p>I build web and mobile apps with React, Flutter and Python. I study computer science at <strong>Marian Engineering College</strong> in Kerala.</p>
            <p>At <strong>Richinnovations</strong>, I worked on the Letmego parking app. Now I’m building <strong>AquaLab</strong>, a survey boat that maps water quality and spots floating waste.</p>
          </div>
          <div className="actions">
            <a className="button primary" href="#projects">View projects <FiArrowDownRight /></a>
            <a className="button ghost" href="#contact"><FiMail /> Contact me</a>
          </div>
        </div>
        <CoderAvatar />
      </div>
      <div className="container hero-foot">
        <Socials />
        <a className="scroll" href="#projects" aria-label="Scroll to projects"><FiArrowDown /></a>
        <div className="scene-controls">
          <Location />
          <MotionButton />
        </div>
      </div>
    </section>
  );
}
