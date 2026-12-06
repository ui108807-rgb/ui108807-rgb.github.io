import { motion, useScroll, useSpring } from 'framer-motion';

export function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionLabel({ children, number }) {
  return (
    <div className="section-label">
      <span className="pixel-dot" aria-hidden="true" />
      <span>{children}</span>
      {number && <span className="section-number">{number}</span>}
    </div>
  );
}

export function Tag({ children, accent = false }) {
  return <span className={`tag ${accent ? 'accent' : ''}`}>{children}</span>;
}

export function Metric({ value, label }) {
  return (
    <div className="metric">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}
