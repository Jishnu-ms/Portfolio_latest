export default function Orbit() {
  return (
    <svg className="orbit" aria-hidden="true" viewBox="0 0 460 300">
      <defs>
        <radialGradient id="planet-light" cx=".25" cy=".12" r=".94">
          <stop stopColor="#ffddba"/><stop offset=".23" stopColor="#ee99b8"/>
          <stop offset=".52" stopColor="#a56cde"/><stop offset=".77" stopColor="#533798"/>
          <stop offset="1" stopColor="#191941"/>
        </radialGradient>
        <radialGradient id="atmosphere">
          <stop stopColor="#b980fc" stopOpacity=".65"/><stop offset="1" stopColor="#8044d5" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="ice-ring">
          <stop stopColor="#7468d3"/><stop offset=".37" stopColor="#e3dfff"/>
          <stop offset=".65" stopColor="#ffccbe"/><stop offset="1" stopColor="#d694da"/>
        </linearGradient>
        <clipPath id="planet-edge"><circle r="85"/></clipPath>
        <path id="glint" d="M0-9Q1-1 8 0Q1 1 0 9Q-1 1-8 0Q-1-1 0-9" />
      </defs>
      <g transform="translate(217 148) rotate(-19)">
        <circle r="148" fill="url(#atmosphere)"/>
        <g className="planet">
          <g stroke="url(#ice-ring)" fill="none">
            <ellipse rx="181" ry="38" strokeWidth="8" opacity=".64"/>
            <ellipse rx="195" ry="43" opacity=".8"/>
            <ellipse rx="165" ry="33" strokeWidth="3" opacity=".55"/>
          </g>
          <circle r="85" fill="url(#planet-light)"/>
          <g clipPath="url(#planet-edge)" fill="none" stroke="#ffd4e8">
            <g className="cloud-bands">
              <path d="M-170-67 Q-40-38 150-60" opacity=".2" strokeWidth="15"/>
              <path d="M-170-51 Q20-12 150-47" opacity=".34" strokeWidth="3"/>
              <path d="M-170-31 Q-30-13 150-27" opacity=".15" strokeWidth="8"/>
              <path d="M-170-20 Q-55-8 45-14 T158-10" opacity=".22" strokeWidth="2"/>
              <path d="M-170-7 Q-28 27 150-2" opacity=".12" strokeWidth="15"/>
              <path d="M-170 12 Q-10 41 150 12" opacity=".21" strokeWidth="4"/>
              <path d="M-170 36 Q-50 68 150 34" opacity=".12" strokeWidth="7"/>
              <path d="M-170 49 Q10 82 150 53" opacity=".12" strokeWidth="4"/>
            </g>
          </g>
          <g stroke="url(#ice-ring)" fill="none">
            <path d="M-181 0a181 38 0 0 0 362 0" strokeWidth="8"/>
            <path d="M-165 0a165 33 0 0 0 330 0" strokeWidth="3" opacity=".85"/>
            <path d="M-195 0a195 43 0 0 0 390 0"/>
            <path className="ring-light" d="M-195 0a195 43 0 0 0 390 0" pathLength="100" stroke="white" strokeLinecap="round" strokeWidth="4"/>
          </g>
          <circle className="moon" cx="133" cy="72" r="15" fill="url(#planet-light)"/>
        </g>
      </g>
      <g fill="#ffe7cd">
        <use href="#glint" x="65" y="100"/><use href="#glint" x="324" y="47"/>
        <use href="#glint" x="384" y="185"/><use href="#glint" x="164" y="254"/>
      </g>
    </svg>
  );
}
