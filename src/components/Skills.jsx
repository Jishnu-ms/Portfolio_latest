import { FiCode, FiLayout, FiServer, FiCpu, FiTool, FiCloud } from 'react-icons/fi';
import Signal from './Signal';
import './Skills.css';

const groups = [
  ['Languages', FiCode, ['Python', 'Dart', 'TypeScript', 'JavaScript', 'Java', 'C', 'SQL']],
  ['Web & mobile', FiLayout, ['React', 'Flutter', 'Vite', 'HTML', 'CSS', 'Leaflet', 'Chart.js']],
  ['Backend & data', FiServer, ['FastAPI', 'Node.js', 'REST APIs', 'Firebase', 'Supabase', 'PostgreSQL', 'WebSockets']],
  ['Machine learning', FiCpu, ['PyTorch', 'Deep learning', 'YOLO11', 'Computer vision', 'ONNX', 'CLIP']],
  ['AI & retrieval', FiCloud, ['RAG', 'ChromaDB', 'Embeddings', 'BM25', 'Hybrid search', 'Reranking', 'Gemini API', 'ChatGPT', 'Claude', 'Perplexity']],
  ['Tools & deployment', FiTool, ['Git', 'GitHub', 'Linux', 'Figma', 'VS Code', 'Antigravity', 'Cursor', 'Vercel', 'Render', 'Cloudflare Pages', 'Kaggle']]
];

export default function Skills() {
  return (
    <section id="skills" className="container block" aria-labelledby="skills-title">
      <header className="toolkit-title reveal">
        <div>
          <p className="eyebrow">Skills</p>
          <h2 id="skills-title" className="heading">My toolkit</h2>
        </div>
        <Signal />
      </header>
      <div className="toolkit">
        {groups.map(([name, Icon, skills]) => (
          <div key={name} className="skill-group reveal">
            <Icon aria-hidden="true" /><h3>{name}</h3>
            <div className="tech">{skills.map((skill,i) => <span key={skill} style={{animationDelay: i * 48 + 'ms'}}>{skill}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
