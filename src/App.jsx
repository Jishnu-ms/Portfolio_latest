import { useState } from 'react';
import '@fontsource-variable/manrope/index.css';
import '@fontsource-variable/space-grotesk/index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useScrollReveal from './hooks/useScrollReveal';
import { PageMotion } from './motion';
import './motion.css';

export default function App() {
  const [paused, setPaused] = useState(false);
  useScrollReveal(paused);
  return (
    <PageMotion.Provider value={{ paused, toggle: () => setPaused(current => !current) }}>
      <div className="portfolio" data-paused={paused}>
        <a className="skip" href="#projects">Skip to projects</a>
        <Navbar />
        <div className="night" aria-hidden="true">
          <div className="haze" />
          <div className="stardust" />
          <div className="stardust distant" />
          <i className="meteor" />
        </div>
        <main>
          <Hero />
          <Projects />
          <Skills />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </PageMotion.Provider>
  );
}
