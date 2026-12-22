import { useEffect, useRef, useState } from 'react';
import { FiArrowRight, FiArrowUpRight, FiChevronDown, FiChevronUp, FiGithub, FiX,
  FiBookOpen, FiCalendar, FiMapPin, FiSearch, FiCrosshair } from 'react-icons/fi';
import { projects } from '../data/projects';
import projectEffects from './ProjectEffects';
import './Projects.css';

const icons = { book: FiBookOpen, calendar: FiCalendar, map: FiMapPin, search: FiSearch, vision: FiCrosshair };
const filters = ['All', 'Web', 'Mobile', 'AI & ML'];
const featuredCount = 4;

function artwork(project, detail = false) {
  const Icon = icons[project.cover];
  if (Icon) return <div className={`art icon-art ${project.cover}`} aria-hidden="true"><Icon /></div>;
  const src = project.image && (detail || !project.cover) ? `/media/${project.image}.webp` : `/media/${project.cover}.svg`;
  return <img className="art" src={src} alt="" loading={detail ? "eager" : "lazy"} />;
}

function links(project) {
  return (
    <div className="project-links">
      {project.repo && <a target="_blank" rel="noreferrer" href={`https://github.com/Jishnu-ms/${project.repo}`}>
        <FiGithub /> {project.repoLabel || 'Code'}
      </a>}
      {project.demo && <a target="_blank" rel="noreferrer" href={project.demo}>
        {project.demoLabel || 'Live demo'} <FiArrowUpRight />
      </a>}
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const section = useRef(null);
  const filtered = filter === 'All' ? projects : projects.filter(item => item.categories.includes(filter));
  const visible = expanded || filter !== 'All' ? filtered : filtered.slice(0, featuredCount);

  useEffect(() => {
    if (!selected) return;
    const node = dialog.current;
    node.showModal();
    node.scrollTop = 0;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [selected]);

  return (
    <section className="container block" id="projects" ref={section} aria-labelledby="work-title">
      <header className="projects-header reveal">
        <div>
          <p className="eyebrow">Portfolio</p>
          <h2 className="heading" id="work-title">Selected work</h2>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map(name => (
            <button key={name} aria-pressed={filter === name} onClick={() => {
              setFilter(name);
              setExpanded(false);
            }}>{name}</button>
          ))}
        </div>
      </header>
      <div id="work-list" className="work-list">
        {visible.map(project => (
          <article className="project reveal" key={project.title}>
            <button className="project-open" aria-haspopup="dialog" aria-label={`Explore ${project.title}`}
              onClick={() => setSelected(project)}>
              {artwork(project)}
              {projectEffects(project.cover)}
              <span className="open-arrow"><FiArrowUpRight /></span>
            </button>
            <div className="project-caption">
              <div className="project-type">{project.type}</div>
              <h3><button onClick={() => setSelected(project)} aria-haspopup="dialog">{project.title}</button></h3>
              <p>{project.summary}</p>
              <div className="tech">{project.tags.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div>
              <div className="project-actions">
                <button className="text-link" onClick={() => setSelected(project)} aria-haspopup="dialog">
                  Details <FiArrowRight />
                </button>
                {links(project)}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="project-more actions">
        {filter === 'All' && <button className="button ghost" aria-expanded={expanded} aria-controls="work-list"
          onClick={() => {
            if (expanded) section.current.scrollIntoView();
            setExpanded(!expanded);
          }}>{expanded ? <>Show fewer <FiChevronUp /></> : <>View all {projects.length} projects <FiChevronDown /></>}</button>}
        <a className="text-link" href="https://github.com/Jishnu-ms?tab=repositories" target="_blank" rel="noreferrer">
          More on GitHub <FiArrowUpRight />
        </a>
      </div>
      <dialog className="details" ref={dialog} aria-labelledby="project-name" onClose={() => setSelected(null)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
        {selected && <div>
          <button className="close" aria-label="Close project" onClick={() => dialog.current.close()}><FiX /></button>
          {artwork(selected, true)}
          <div className="project-caption">
            <div className="project-type">{selected.type}</div>
            <h3 id="project-name">{selected.title}</h3>
            <p>{selected.detail}</p>
            <p>{selected.technical}</p>
            <div className="tech">{selected.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            {links(selected)}
          </div>
        </div>}
      </dialog>
    </section>
  );
}
