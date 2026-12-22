import { useState, useEffect, useRef } from 'react';
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';
import MotionButton from './MotionButton';
import './Navbar.css';

const pages = ['hero', 'projects', 'skills', 'experience'];
const sections = [...pages, 'contact'];

export default function Navbar() {
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const nav = useRef(null);

  useEffect(() => {
    const nodes = sections.map(id => document.getElementById(id));
    const update = () => {
      setScrolled(window.scrollY > 24);
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = nodes.filter(node => node.getBoundingClientRect().top <= 115).pop();
      setActive(bottom ? 'contact' : current?.id || 'hero');
    };
    function resize() {
      if (window.innerWidth > 850) setOpen(false);
      update();
    }
    function outside(event) {
      if (!nav.current.contains(event.target)) setOpen(false);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', resize);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', resize);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, []);

  return (
    <nav ref={nav} className={`navbar ${scrolled || open ? 'solid' : ''}`} aria-label="Primary"
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          toggle.current.focus();
        }
      }}>
      <div className="container nav-inner">
        <a className="brand" href="#hero" onClick={() => setOpen(false)}>
          <img src="/monogram.svg" alt="" width="35" height="35" />Jishnu MS
        </a>
        <button ref={toggle} className="menu" aria-expanded={open} aria-controls="navigation"
          aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
        <div id="navigation" className={`nav-pages ${open ? 'expanded' : ''}`}>
          {pages.map(page => (
            <a key={page} href={`#${page}`} aria-current={active === page ? 'location' : undefined}
              onClick={() => setOpen(false)}>{page === 'hero' ? 'Home' : page}</a>
          ))}
        </div>
        {active !== 'hero' && <MotionButton />}
        <a className="talk" href="#contact" aria-current={active === 'contact' ? 'location' : undefined}
          onClick={() => setOpen(false)}>Let’s talk <FiArrowUpRight /></a>
      </div>
    </nav>
  );
}
