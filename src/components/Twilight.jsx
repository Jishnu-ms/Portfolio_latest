import './Twilight.css';

// Coordinates on the original 1983 × 793 illustration keep the light on the water.
const reflections = [
  [1453, 594, 28], [1492, 596, 18], [1416, 598, 32], [1470, 602, 51],
  [1446, 610, 34], [1491, 614, 20], [1405, 619, 27], [1434, 625, 55],
  [1463, 633, 34], [1515, 644, 32], [1419, 647, 46], [1473, 658, 38],
  [1438, 663, 59], [1466, 674, 38], [1372, 677, 35], [1467, 683, 70],
  [1441, 691, 27], [1485, 696, 51], [1409, 702, 56], [1478, 710, 37],
  [1411, 719, 44], [1455, 724, 43], [1480, 737, 56], [1446, 750, 30],
  [1291, 645, 22], [1304, 653, 13], [1284, 666, 18], [1302, 679, 14],
];
const stars = Array.from({ length: 38 }, (_, i) => ({
  left: (i * 37.17 + 3) % 100 + '%',
  top: (i * i * 3.3 + 9) % 31 + '%',
  animationDelay: -i * 0.76 + 's',
  animationDuration: 2.1 + i % 5 * 0.46 + 's'
}));

export default function Twilight() {
  return (
    <div className="twilight" aria-hidden="true">
      <div className="landscape">
        <div className="sun-halo" />
        <svg className="lake" viewBox="0 0 1983 793">
          {reflections.map(([x,y,width], index) => (
            <rect key={y} x={x} y={y} rx="1" width={width} height={y > 630 ? 2.5 : 1.6}
              style={{ animationDuration: 2.4 + (index % 6) * .44 + 's', animationDelay: -index * .68 + 's' }} />
          ))}
        </svg>
      </div>
      <div className="sky">
        {stars.map((style, i) => <i key={i} style={style} />)}
        <b className="meteor" /><b className="meteor second" />
      </div>
      <div className="fireflies">
        {Array.from({ length: 14 }, (_, i) => (
          <i key={i} style={{
            left: (i * 29 + 3) % 100 + '%', bottom: (i * 13) % 30 + '%',
            animationDelay: -i * 2.21 + 's', animationDuration: 6 + i % 5 + 's'
          }} />
        ))}
      </div>
    </div>
  );
}
