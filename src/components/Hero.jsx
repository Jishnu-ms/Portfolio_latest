import { useState, useEffect } from 'react';
import { FiArrowDown, FiArrowDownRight, FiMapPin, FiMail } from 'react-icons/fi';
import { Socials } from './Socials';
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
  return (
    <section id="hero" className="hero" aria-labelledby="name">
      <div className="sky" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      <div className="container intro">
        <div className="availability"><span />Available for work</div>
        <h1 id="name">Jishnu MS<span>.</span></h1>
        <h2>Full-stack Developer</h2>
        <p>I build web and mobile apps with React, Flutter and Python, from document search to AI-powered water surveys.</p>
        <div className="actions">
          <a className="button primary" href="#projects">View projects <FiArrowDownRight /></a>
          <a className="button ghost" href="#contact"><FiMail /> Contact me</a>
        </div>
      </div>
      <div className="container hero-foot">
        <Socials />
        <a className="scroll" href="#projects" aria-label="Scroll to projects"><FiArrowDown /></a>
        <Location />
      </div>
    </section>
  );
}
