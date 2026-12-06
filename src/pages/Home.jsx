import { useEffect } from 'react';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Projects from '../sections/Projects';
import Contact from '../sections/Contact';

const sections = {
  about: About,
  projects: Projects,
  contact: Contact,
};

export default function Home({ section = 'home' }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [section]);

  const Content = sections[section] || Hero;
  return (
    <main
      key={section}
      id="main"
      tabIndex={-1}
      className={section === 'home' ? 'home-page' : 'section-page'}
    >
      <Content />
    </main>
  );
}
