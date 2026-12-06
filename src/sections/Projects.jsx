import { useState } from 'react';
import { filters, projects } from '../data/projects';
import { Reveal, SectionLabel } from '../components/ui';
import FeaturedProject from '../components/FeaturedProject';
import ProjectCard from '../components/ProjectCard';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const selected = projects.filter(
    (p) => filter === 'All' || p.category === filter
  );
  const featured = selected.filter((p) => p.featured);
  const regular = selected.filter((p) => !p.featured);

  return (
    <section className="projects container">
      <Reveal>
        <SectionLabel number="02 — SELECTED WORK">PROJECTS</SectionLabel>
        <div className="section-heading">
          <h1>
            Selected <span>Projects</span>
          </h1>
          <p>
            SKT 에이전트 온톨로지 맵(PM)을 포함한 AI·AX 서비스 기획·구축(4건) 및
            해커스 교육그룹 마케팅팀 데이터 기반 최적화(3건) 프로젝트입니다.
          </p>
        </div>

        <div className="filters" role="group" aria-label="프로젝트 카테고리">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              className={filter === f ? 'selected' : ''}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <span className="sr-only" aria-live="polite">
          {selected.length}개의 프로젝트
        </span>
      </Reveal>

      {featured.length > 0 && (
        <div className="featured-list">
          {featured.map((p) => (
            <FeaturedProject key={p.id} project={p} />
          ))}
        </div>
      )}

      {regular.length > 0 && (
        <div className="project-grid">
          {regular.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      )}
    </section>
  );
}
