import { FiArrowUpRight } from 'react-icons/fi';
import CoderAvatar from './CoderAvatar';
import './About.css';

export default function About() {
  return (
    <section id="about" className="block" aria-labelledby="about-title">
      <div className="container bio">
        <CoderAvatar />
        <div className="reveal">
          <p className="eyebrow">About me</p>
          <h2 className="heading" id="about-title">Hi, I’m Jishnu.</h2>
          <p>I’m a computer science student at <strong>Marian Engineering College</strong> in Kerala. I work across mobile apps, web interfaces and the APIs behind them.</p>
          <p>At <strong>Richinnovations</strong>, I worked on Flutter apps including Letmego. The challenge was helping someone blocked in a parking space reach the other driver quickly.</p>
          <p>These days I’m working on <strong>AquaLab</strong>. I’m bringing sensor readings and computer vision together so a survey team can see what was in the water at each point on a boat’s route.</p>
          <a href="#contact" className="text-link">Let’s talk <FiArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
