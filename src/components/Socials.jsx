import { FaGithub, FaLinkedinIn, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';

export function Socials() {
  return (
    <div className="socials">
      <a href="https://github.com/Jishnu-ms" aria-label="GitHub" target="_blank" rel="noreferrer"><FaGithub /></a>
      <a href="https://www.linkedin.com/in/jishnums830/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
      <a href="mailto:jishnums830@gmail.com" aria-label="Email Jishnu"><FiMail /></a>
    </div>
  );
}

export function Channels() {
  return (
    <div className="socials">
      <a href="https://www.youtube.com/@Jishnu_ms" aria-label="YouTube" target="_blank" rel="noreferrer"><FaYoutube /></a>
      <a href="https://instagram.com/jishnl_l" aria-label="Instagram" target="_blank" rel="noreferrer"><FaInstagram /></a>
    </div>
  );
}
