import Orbit from './Orbit';
import './Experience.css';

const milestones = [
  ['2026 — Present', 'AquaLab', 'Final-year project', 'Developing the route planner, simulator and monitoring dashboard for a water survey boat. Integrating a nine-class floating waste detector with geotagged readings.'],
  ['2026', 'AI research project', 'Construction cost estimation', 'Trained a deep neural network in PyTorch to estimate construction costs. Connected predictions to a FastAPI service, a React interface and the BuildXInfo Flutter app.'],
  ['Jun — Oct 2025', 'Software Engineering Intern', 'Richinnovations', 'Developed multiple production Flutter apps with the engineering team. My main project was Letmego, where I contributed to core features and worked on mobile performance.'],
  ['2023 — 2027', 'B.Tech in Computer Science & Engineering', 'Marian Engineering College · KTU', 'As a student developer, I study data structures, algorithms and software engineering. My mobile projects include a published Bible app built with Flutter and Firebase.']
];

export default function Experience() {
  return (
    <section className="container block journey" id="experience" aria-labelledby="journey-title">
      <header>
        <p className="eyebrow">Experience</p>
        <h2 className="heading" id="journey-title">Work &amp; education</h2>
        <Orbit />
      </header>
      <ol>
        {milestones.map(([date, title, place, text]) => (
          <li key={title} className="reveal">
            <span>{date}</span>
            <h3>{title}</h3>
            <strong>{place}</strong>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
