import { FiArrowUp } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { Socials, Channels } from './Socials';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="container">
      <div className="footer-main reveal">
        <a href="#hero" className="brand"><img src="/monogram.svg" alt="" width="32" height="32" />Jishnu MS</a>
        <div className="networks"><Socials /><Channels /></div>
        <a href="#hero" className="text-link">Back to top <FiArrowUp /></a>
      </div>
      <div className="footer-base">
        <span>© {new Date().getFullYear()} Jishnu MS. All rights reserved.</span>
        <span>Built with React and <FaHeart aria-label="love" /></span>
      </div>
    </footer>
  );
}
