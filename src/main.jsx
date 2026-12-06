import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Intro from './components/Intro';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import './styles/variables.css';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <Intro>
        <HashRouter>
          <a
            className="skip-link"
            href="#main"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('main')?.focus();
            }}
          >
            본문으로 이동
          </a>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<Home section="about" />} />
            <Route path="/projects" element={<Home section="projects" />} />
            <Route path="/contact" element={<Home section="contact" />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="*" element={<Home />} />
          </Routes>
          <Footer />
        </HashRouter>
      </Intro>
    </MotionConfig>
  </React.StrictMode>
);
