import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { site } from '../data/site';
import { projects } from '../data/projects';
import { Reveal, SectionLabel, Tag } from '../components/ui';
import ProjectCard from '../components/ProjectCard';

// 10x5 pixel pattern encoding "AX" motif in Forest & Cream
const PIXEL_PATTERN = [
  0, 1, 1, 0, 0, 1, 0, 0, 1, 0,
  1, 0, 0, 1, 0, 0, 1, 1, 0, 0,
  1, 1, 1, 1, 0, 0, 1, 1, 0, 0,
  1, 0, 0, 1, 0, 1, 0, 0, 1, 0,
  2, 0, 0, 2, 0, 2, 0, 0, 2, 2,
];

const HERO_KPIS = [
  ['50% → 10%', '사내 RAG 출처 오류율 개선'],
  ['4H → 5M', '월마감 보고서 자동화 단축'],
  ['+120%', 'AI 검색(GEO) 자연유입 증가'],
  ['+1,200%', 'GTM·픽셀 이벤트 신청 증가'],
];

const MARQUEE_ITEMS = [
  'PYTHON',
  'JAVA',
  'LANGCHAIN',
  'RAG',
  'FASTAPI',
  'N8N',
  'DOCKER',
  'BIGQUERY',
  'GTM · GEO',
  'AX TRANSFORMATION',
];

export default function Hero() {
  const previewProjects = projects.slice(0, 3);

  return (
    <>
      <section className="hero container">
        <div className="hero-grid">
          <Reveal className="hero-copy">
            <div>
              <div className="hero-status">
                <span className="pixel-dot" aria-hidden="true" />
                {site.role}
              </div>
              <div className="hero-name-block">
                <h1 className="hero-name-en">{site.nameEn}</h1>
                <span className="hero-name-ko">{site.nameKo}</span>
              </div>
              <p className="hero-description">{site.headline}</p>
              <p className="hero-sub">{site.subheadline}</p>
              <div className="tags" aria-label="주요 기술 키워드">
                {site.keywords.map((kw, index) => (
                  <Tag key={kw} accent={index === 0 || index === 3}>
                    {kw}
                  </Tag>
                ))}
              </div>
            </div>
            <div className="hero-actions">
              <Link to="/projects" className="primary-button">
                프로젝트 전체 보기 <ArrowRight size={17} />
              </Link>
              <Link to="/about" className="secondary-button">
                경력 및 역량 <ArrowUpRight size={17} />
              </Link>
            </div>
          </Reveal>

          <Reveal className="hero-board" delay={0.08}>
            <div className="hero-board-header">
              <span>// AX IMPACT MATRIX</span>
              <span>HACKERS · MARKETING AX</span>
            </div>
            <div className="pixel-matrix" aria-hidden="true">
              {PIXEL_PATTERN.map((state, idx) => (
                <div
                  key={idx}
                  className={`pixel-cell ${state === 1 ? 'on' : state === 2 ? 'dim' : ''}`}
                />
              ))}
            </div>
            <div className="hero-kpi-grid">
              {HERO_KPIS.map(([val, label]) => (
                <div key={val} className="hero-kpi">
                  <strong>{val}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <div className="hero-board-footer">
              <span>06 VERIFIED PROJECTS</span>
              <span>UI108807-RGB.GITHUB.IO</span>
            </div>
          </Reveal>
        </div>

        <div className="marquee-strip" aria-hidden="true">
          <div className="marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span key={i}>■ {item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="home-preview container">
        <div className="preview-header">
          <div>
            <SectionLabel number="01 — HIGHLIGHTS">AX & AUTOMATION HIGHLIGHTS</SectionLabel>
            <h2 style={{ marginTop: 14 }}>Featured Work</h2>
          </div>
          <Link to="/projects" className="secondary-button">
            전체 6개 프로젝트 보기 <ArrowRight size={16} />
          </Link>
        </div>
        <div className="home-preview-grid">
          {previewProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </>
  );
}
