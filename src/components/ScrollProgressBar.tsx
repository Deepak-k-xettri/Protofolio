import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Razor-thin GPU-composited reading progress hairline anchored inside the fixed navbar.
 * Driven purely by Framer Motion's scroll motion values — zero React re-renders per scroll frame.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      data-testid="scroll-progress-bar"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#F2F2F0]/55"
    />
  );
}
