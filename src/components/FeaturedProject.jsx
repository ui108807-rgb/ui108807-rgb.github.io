import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import { Metric, Reveal, Tag } from './ui';
import ProjectDiagram from './ProjectDiagram';

export default function FeaturedProject({ project: p }) {
  return (
    <Reveal>
      <Link className="featured" to={`/projects/${p.id}`} aria-label={`${p.title} 상세 보기`}>
        <div className="featured-copy">
          <div className="project-eyebrow">
            <span className="eyebrow-badge">{p.category}</span>
            <span>PROJECT {p.order}</span>
          </div>
          <h3>{p.title}</h3>
          <p>{p.subtitle}</p>
          <div className="development-highlight">
            <span>{p.role}</span>
            <strong>{p.highlight}</strong>
          </div>
          <div className="tags">
            {p.tech.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          <div className="metrics">
            {p.metrics.map(([value, label]) => (
              <Metric key={value} value={value} label={label} />
            ))}
          </div>
          <span className="project-cta">
            View Case Study <ArrowUpRight size={17} />
          </span>
        </div>
        <div className="featured-visual">
          <div className="visual-heading">
            <span>{p.diagramHeading}</span>
            <span>{p.order} / {String(projects.length).padStart(2, '0')}</span>
          </div>
          <ProjectDiagram id={p.id} />
          <div className="visual-caption">{p.diagramCaption}</div>
        </div>
      </Link>
    </Reveal>
  );
}
