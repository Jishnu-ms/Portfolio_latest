const waves = [
  'M0 60 C115 60 117 12 212 28 S338 116 437 73 S571 22 700 60',
  'M0 60 C92 60 140 114 238 87 S355 2 448 48 S569 96 700 60',
  'M0 60 C160 60 200 10 350 60 S529 60 700 60'
];

export default function Signal() {
  return (
    <svg aria-hidden="true" className="signal" viewBox="0 0 700 120" fill="none">
      <defs>
        <linearGradient id="wave">
          <stop stopColor="#b799ff" stopOpacity="0" />
          <stop offset=".29" stopColor="#ac8eff"/>
          <stop offset=".59" stopColor="#efadcc"/>
          <stop offset=".84" stopColor="#7be2ff"/>
          <stop offset="1" stopColor="#7be2ff" stopOpacity="0"/>
        </linearGradient>
      </defs>
      {waves.map((path, i) => (
        <g key={path}>
          {[0,.2,.4,.6,.8].map(step => (
            <path key={step} stroke="url(#wave)" opacity={.68-step*.6}
              transform={`translate(0 ${step * 60}) scale(1 ${1-step})`} d={path} />
          ))}
          <path className="pulse-trail" d={path} pathLength="100" stroke="url(#wave)"
            strokeWidth="3" style={{ animationDelay:-2.2*i+'s', animationDuration:6+i+'s' }} />
        </g>
      ))}
    </svg>
  );
}
