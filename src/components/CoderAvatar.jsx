import { useState } from 'react';
import { FiMapPin, FiPause, FiPlay } from 'react-icons/fi';
import avatar from './assets/coder.webp';
import './CoderAvatar.css';

// The transparent display layers share the illustration's native coordinates.
const code = [
  [0, 0, 78], [1, 20, 46], [2, 40, 77], [2, 60, 57],
  [1, 80, 96], [0, 111, 66], [1, 131, 77], [2, 151, 52], [1, 171, 87],
];
const keys = [[803, 971], [903, 994], [835, 1010], [773, 942], [884, 966], [931, 982]];

export default function CoderAvatar() {
  const [paused, setPaused] = useState(false);

  return (
    <figure className="coder reveal" data-paused={paused}>
      <img src={avatar} width="1254" height="1254" loading="eager"
        alt="A smiling cartoon robot in a purple hoodie coding at a neon-lit workstation" />
      <svg className="coder-scene" viewBox="0 0 1254 1254" aria-hidden="true">
        <defs>
          <radialGradient id="visor">
            <stop offset=".62" stopColor="#080d29" />
            <stop offset="1" stopColor="#080d29" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="glow">
            <stop stopColor="#fff" />
            <stop offset=".27" stopColor="currentColor" stopOpacity=".8" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="eyes">
          <ellipse cx="435" cy="580" rx="104" ry="81" fill="url(#visor)" />
          <ellipse cx="588" cy="582" rx="60" ry="63" fill="url(#visor)" />
          <path className="blink" fill="#34f6ff" d="M385 618v-21h15v-16h16v-16h17v-14h32v15h12v16h10v22h-17v-12h-16v-15h-17v15h-15v13h-16v13Z
            M556 606v-19h10v-15h12v-16h23v13h11v14h10v23h-14v-15h-10v-12h-12v13h-12v14Z" />
          <path className="lids" stroke="#34f6ff" strokeWidth="15" d="M390 602l92-7m78 1 59-2" />
        </g>
        <circle className="beacon" cx="286" cy="259" r="80" fill="url(#glow)" color="#ff942e" />
        <ellipse className="headset" cx="131" cy="620" rx="66" ry="91" fill="none"
          stroke="#fff" strokeWidth="12" strokeLinecap="round" strokeDasharray="22 78" pathLength="100" />
        <g transform="matrix(1 -.23 .02 1 1096 466)">
          <rect x="-6" y="-12" width="136" height="206" rx="4" fill="#181531" />
          {code.map(([indent, y, length], i) => (
            <path className="code-line" style={{ animationDelay: i * 0.47 + 's' }}
              key={y} d={`M${indent * 10} ${y}h${length}`} pathLength="1"
              stroke={['#65efd0', '#af9bff', '#ffc082'][indent]} strokeWidth="7" strokeLinecap="round" />
          ))}
          <path className="caret" d="M0 -6v14" stroke="#fff" strokeWidth="7" />
        </g>
        {keys.map(([x,y], i) => (
          <ellipse key={x} className="key-light" cx={x} cy={y} rx="43" ry="27"
            fill="url(#glow)" color={i % 2 ? '#cc75ff' : '#40edff'} style={{ animationDelay: i * 0.34 + 's' }} />
        ))}
        <g className="spark" fill="#ff83bc">
          <path d="M816 755h11v-7h13v7h8v-7h13v7h10v15h-8v9h-9v8h-8v7h-6v-7h-8v-8h-8v-9h-8Z" />
        </g>
      </svg>
      <figcaption><FiMapPin /> Thiruvananthapuram, India</figcaption>
      <button type="button" aria-label={paused ? 'Play avatar animation' : 'Pause avatar animation'}
        onClick={() => setPaused(value => !value)}>
        {paused ? <FiPlay /> : <FiPause />}
      </button>
    </figure>
  );
}
