import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, Tag } from './ui';
import ProjectDiagram from './ProjectDiagram';

export default function ProjectCard({ project: p }) {
  const topMetric = p.metrics?.[0];
  return (
    <Reveal>
      <Link className="project-card" to={`/projects/${p.id}`} aria-label={`${p.title} 상세 보기`}>
        <div className="card-visual">
          <ProjectDiagram id={p.id} compact />
        </div>
        <div className="project-eyebrow">
          <span className="eyebrow-badge">{p.category}</span>
          <span>#{p.order}</span>
        </div>
        <h3>{p.title}</h3>
        <p>{p.subtitle}</p>
        {topMetric && (
          <div className="card-metric-pill">
            {topMetric[0]} · {topMetric[1]}
          </div>
        )}
        <div className="tags">
          {p.tech.slice(0, 4).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <span className="project-cta">
          View Details <ArrowUpRight size={16} />
        </span>
      </Link>
    </Reveal>
  );
}
