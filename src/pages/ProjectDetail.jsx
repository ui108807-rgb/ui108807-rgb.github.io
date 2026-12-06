import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { projects } from '../data/projects';
import { Metric, Reveal, ScrollProgress, SectionLabel, Tag } from '../components/ui';
import ProjectDiagram from '../components/ProjectDiagram';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id]);

  if (!project) {
    return (
      <main id="main" tabIndex={-1} className="detail container">
        <div className="case-header">
          <h1>프로젝트를 찾을 수 없습니다.</h1>
          <Link className="primary-button" to="/projects" style={{ marginTop: 20 }}>
            <ArrowLeft size={16} /> 프로젝트 목록으로
          </Link>
        </div>
      </main>
    );
  }

  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <main id="main" tabIndex={-1} className="detail container">
      <ScrollProgress />
      <Link className="back-link" to="/projects">
        <ArrowLeft size={15} /> BACK TO PROJECTS
      </Link>

      <Reveal className="case-header">
        <SectionLabel number={`PROJECT ${project.order}`}>{project.track}</SectionLabel>
        <h1>{project.title}</h1>

        <dl className="facts-grid">
          <div>
            <dt>ORGANIZATION</dt>
            <dd>{project.organization}</dd>
          </div>
          <div>
            <dt>CATEGORY</dt>
            <dd>{project.category}</dd>
          </div>
          <div>
            <dt>ROLE</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>{project.metricLabel || 'KEY IMPACT'}</dt>
            <dd>{project.metrics[0]?.[0]}</dd>
          </div>
        </dl>

        <div className="tags">
          {project.tech.map((t) => (
            <Tag key={t} accent>
              {t}
            </Tag>
          ))}
        </div>

        <div className="metrics" style={{ marginTop: 26 }}>
          {project.metrics.map(([val, label]) => (
            <Metric key={val} value={val} label={label} />
          ))}
        </div>
      </Reveal>

      <Reveal className="case-diagram-box" delay={0.06}>
        <div className="case-diagram-header">
          <span>// {project.diagramHeading}</span>
          <span>{project.diagramCaption}</span>
        </div>
        <ProjectDiagram id={project.id} />
      </Reveal>

      <div className="case-chapters">
        {project.chapters.map((chapter) => (
          <Reveal key={chapter.index} className="case-chapter">
            <div className="case-chapter-index">
              <span>{chapter.index}</span>
            </div>
            <div>
              <h2>{chapter.title}</h2>
              <p>{chapter.body}</p>
              {chapter.bullets?.length > 0 && (
                <ul className="case-bullets">
                  {chapter.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <Link className="next-project" to={`/projects/${nextProject.id}`}>
        <div>
          <small>NEXT PROJECT · {nextProject.order}</small>
          <h3>{nextProject.title}</h3>
        </div>
        <ArrowRight size={24} />
      </Link>
    </main>
  );
}
