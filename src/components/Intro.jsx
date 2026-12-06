import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import profileImg from '../assets/profile.png';

export default function Intro({ children }) {
  const [visible, setVisible] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 1850);
    const onKey = (e) => {
      if (e.key === 'Escape') setVisible(false);
    };
    const pref = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onPrefChange = () => {
      if (pref.matches) setVisible(false);
    };
    window.addEventListener('keydown', onKey);
    pref.addEventListener('change', onPrefChange);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
      pref.removeEventListener('change', onPrefChange);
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
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
              >
                <img src={profileImg} alt="이우성 프로필 사진" />
              </motion.div>
              <div className="intro-kicker">AX PORTFOLIO // 2026</div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                LEE WOOSUNG<span>.</span>
              </motion.h1>
              <div className="intro-journey">
                {['DATA', 'AUTOMATION', 'AX VALUE'].map((step, i) => (
                  <motion.span
                    key={step}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.45 + i * 0.16 }}
                  >
                    {i > 0 && <i aria-hidden="true">→</i>}
                    {step}
                  </motion.span>
                ))}
              </div>
              <motion.div
                className="intro-bar"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.1, delay: 0.35 }}
              />
            </div>
            <button type="button" className="intro-skip" onClick={() => setVisible(false)}>
              SKIP ↗
            </button>
            <span className="intro-footer">AX TRANSFORMATION FOR REAL BUSINESS VALUE</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
