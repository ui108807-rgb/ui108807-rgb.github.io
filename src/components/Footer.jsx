import { site } from '../data/site';

export default function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} {site.nameEn} ({site.nameKo}). ALL RIGHTS RESERVED.</span>
        <span>AX TRANSFORMATION · PYTHON · LANGCHAIN · RAG</span>
        <a href={site.github} target="_blank" rel="noreferrer">
          GITHUB ↗
        </a>
      </div>
    </footer>
  );
}
