import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import profileImg from '../assets/profile.png';

export default function Intro({ children }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setVisible(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [visible]);

  return (
    <>
      {!visible && children}
      <AnimatePresence>
        {visible && (
          <motion.div
            key="intro"
            className="intro-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="intro-content">
              <motion.div
                className="intro-portrait"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
              >
                <img src={profileImg} alt="이우성 프로필 사진" />
              </motion.div>
              <div className="intro-kicker">AX PORTFOLIO // 2026</div>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
              >
                LEE WOOSUNG<span>.</span>
              </motion.h1>
              <motion.div
                className="intro-journey"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18 }}
              >
                <span>DATA</span>
                <i aria-hidden="true">→</i>
                <span>AUTOMATION</span>
                <i aria-hidden="true">→</i>
                <span>AX VALUE</span>
              </motion.div>
              <motion.p
                className="intro-tagline"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.24 }}
              >
                AX TRANSFORMATION FOR REAL BUSINESS VALUE
              </motion.p>
              <motion.div
                className="intro-bar"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.25 }}
              />
            </div>
            <button type="button" className="intro-skip" onClick={() => setVisible(false)}>
              SKIP ↗
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
