import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { site } from '../data/site';
import { Reveal, SectionLabel } from '../components/ui';

export default function Contact() {
  const [copiedKey, setCopiedKey] = useState('');

  const copyValue = async (e, key, value) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(''), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section className="contact-page container">
      <Reveal>
        <SectionLabel number="03 — GET IN TOUCH">CONTACT</SectionLabel>
      </Reveal>
      <div className="contact-grid">
        <Reveal className="contact-intro">
          <div>
            <span className="tag" style={{ background: '#F3EBDD', color: '#1B2820' }}>AVAILABLE FOR AX ROLES</span>
            <h1>
              LET&apos;S BUILD <span>AX VALUE</span>
            </h1>
            <p>
              현업의 문제를 정의하고 AI와 자동화 기술로 실질적인 비즈니스 임팩트를
              만드는 AX 직무 기회를 찾고 있습니다. 편하게 연락 주세요.
            </p>
          </div>
          <div className="hero-board-footer" style={{ marginTop: 32 }}>
            <span>{site.nameKo} · {site.nameEn}</span>
            <span>SEOUL, KR</span>
          </div>
        </Reveal>

        <Reveal className="contact-list" delay={0.08}>
          <a className="contact-card" href={`mailto:${site.email}`}>
            <div className="contact-card-meta">
              <small>EMAIL</small>
              <strong>{site.email}</strong>
            </div>
            <div className="contact-card-actions">
              <button
                type="button"
                className="copy-btn"
                onClick={(e) => copyValue(e, 'email', site.email)}
                aria-label="이메일 주소 복사"
              >
                {copiedKey === 'email' ? <Check size={13} /> : <Copy size={13} />}
                {copiedKey === 'email' ? '복사됨' : '복사'}
              </button>
              <ArrowUpRight size={20} />
            </div>
          </a>

          <a className="contact-card" href={`tel:${site.phone}`}>
            <div className="contact-card-meta">
              <small>PHONE</small>
              <strong>{site.phone}</strong>
            </div>
            <div className="contact-card-actions">
              <button
                type="button"
                className="copy-btn"
                onClick={(e) => copyValue(e, 'phone', site.phone)}
                aria-label="전화번호 복사"
              >
                {copiedKey === 'phone' ? <Check size={13} /> : <Copy size={13} />}
                {copiedKey === 'phone' ? '복사됨' : '복사'}
              </button>
              <ArrowUpRight size={20} />
            </div>
          </a>

          <a
            className="contact-card"
            href={site.github}
            target="_blank"
            rel="noreferrer"
          >
            <div className="contact-card-meta">
              <small>GITHUB</small>
              <strong>{site.github.replace('https://', '')}</strong>
            </div>
            <div className="contact-card-actions">
              <ArrowUpRight size={20} />
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
