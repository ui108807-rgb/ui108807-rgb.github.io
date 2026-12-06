import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { careerExperiences, pillars, skillGroups } from '../data/experiences';
import { Reveal, SectionLabel, Tag } from '../components/ui';

export default function About() {
  return (
    <section className="about-page container">
      <Reveal>
        <SectionLabel number="01 — PROFILE & EXPERIENCE">ABOUT</SectionLabel>
        <div className="about-banner">
          <span className="tag accent">HOPE ROLE // AX</span>
          <h1>
            WORKFLOW TO <span>AX VALUE</span>
          </h1>
          <p className="about-lead">
            AX 전환을 통해 비즈니스 가치를 만들어가고 싶습니다.
          </p>
          <p className="about-summary">
            해커스 교육그룹 마케팅팀에서 현업 데이터를 가장 가까이에서 다루며, 반복 업무 자동화와
            보안 환경 기반 AI(RAG·sLLM) 시스템 구축, 그리고 데이터 기반 성과 최적화(GEO·BigQuery·GTM)를
            직접 설계하고 배포해 왔습니다. 기술 자체보다 현장이 즉시 활용할 수 있는 안정성과
            측정 가능한 임팩트에 집중합니다.
          </p>
        </div>
      </Reveal>

      <div className="pillars-grid">
        {pillars.map((pillar) => (
          <Reveal key={pillar.number} className="pillar-card">
            <span className="pillar-num">{pillar.number}</span>
            <h3>{pillar.title}</h3>
            <p>{pillar.description}</p>
          </Reveal>
        ))}
      </div>

      <div className="experience-split">
        <Reveal className="experience-box">
          <h2>EXPERIENCE TRACK</h2>
          <ol className="career-track">
            {careerExperiences.map((item) => (
              <li key={item.title} className="career-stop">
                <span className="career-dot" aria-hidden="true" />
                <div className="career-period">{item.period}</div>
                <div className="career-title-row">
                  <h3>{item.title}</h3>
                  <Link
                    to={`/projects/${item.projectId}`}
                    aria-label={`${item.title} 관련 프로젝트 보기`}
                    className="copy-btn"
                  >
                    상세 <ArrowUpRight size={13} />
                  </Link>
                </div>
                <div className="career-role">{item.role}</div>
                <p className="career-desc">{item.summary}</p>
                <span className="career-badge">{item.badge}</span>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="experience-box" delay={0.08}>
          <h2>TECH STACK</h2>
          <div className="stack-groups">
            {skillGroups.map((group) => (
              <div key={group.category} className="stack-group">
                <h4>{group.category}</h4>
                <div className="tags">
                  {group.items.map((skill, idx) => (
                    <Tag key={skill} accent={group.category === 'CORE & AI' && idx < 4}>
                      {skill}
                    </Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
