
// These overlays use the same coordinate system as the project illustrations.
const scenes = {
  lake: (
    <>
      <circle className="sonar" cx="400" cy="200" r="106" />
      <circle className="sonar echo" cx="400" cy="200" r="106" />
      <path className="route-light" d="M95 358L205 255 128 231 298 187 255 83 444 62 570 145 694 86" pathLength="100" />
    </>
  ),
  docs: (
    <>
      <g transform="translate(400 200) rotate(7)">
        {[122,109,121,74,62].map((length, index) => (
          <path key={length} className="folio-line" d={`M-62 ${index * 25 - 45}h${length}`}
            pathLength="1" style={{ animationDelay: index * .42 + 's' }} />
        ))}
      </g>
      {[[205,128],[617,246],[650,176],[158,225]].map(([x,y], index) => (
        <path key={x} className="folio-star" style={{ animationDelay: index * -1.23 + 's' }}
          d={`M${x} ${y-20}q2 18 19 20-17 2-19 20-2-18-19-20 17-2 19-20`} />
      ))}
    </>
  ),
  ticket: (
    <>
      <g transform="translate(400 195) rotate(-12)">
        <path className="ticket-scan" d="M100-66h60" />
      </g>
      {Array.from({length:16}, (_, index) => (
        <rect key={index} className="confetti" rx="2" width="8" height="17"
          fill={['#fff8be','#fb84b9','#ffb47f'][index%3]}
          x={index % 2 ? 607 + index*9 : 45 + index*10}
          y={85 + index * 73 % 220}
          style={{animationDelay:-index * .57 + 's'}} />
      ))}
    </>
  ),
  house: (
    <>
      <path className="blueprint" d="M136 216l254 127 274-137M186 186V44m410 160V68M390 370V47" pathLength="100"/>
      <path className="window-light" d="M421 221l45-22v39l-45 22Z"/>
      <path className="window-light upper" d="M411 146l36-18v33l-36 18Z"/>
    </>
  )
};

export default function projectEffects(cover) {
  if (!scenes[cover]) return <span className="cover-sheen" aria-hidden="true" />;
  return <svg className="cover-scene" viewBox="0 0 800 400" aria-hidden="true">{scenes[cover]}</svg>;
}

