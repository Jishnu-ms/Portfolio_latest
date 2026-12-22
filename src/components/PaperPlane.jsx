export default function PaperPlane() {
  return (
    <svg className="paper-plane" viewBox="0 0 400 112" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="vapor">
          <stop stopColor="#cfafff" stopOpacity="0"/>
          <stop offset=".48" stopColor="#d9baff"/>
          <stop offset="1" stopColor="#ffbbac"/>
        </linearGradient>
      </defs>
      <path className="vapor" stroke="url(#vapor)" strokeDasharray="7 8" strokeWidth="2"
        d="M0 69C75 15 110 115 171 62S111 8 138 54S254 103 310 53"/>
      <g className="plane">
        <path fill="#967ae5" d="M305 44L385 8 330 96 324 63Z"/>
        <path fill="#f6ebff" d="M296 40L385 8 324 63Z"/>
        <path fill="#d5c0ff" d="M385 8L336 69 365 91Z"/>
        <path fill="#7051bf" d="M330 96L336 69 347 77Z"/>
      </g>
    </svg>
  );
}
