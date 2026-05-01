import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0%" }}
      className="fixed left-0 right-0 top-0 z-[9998] h-[2px] origin-left bg-gradient-to-r from-[hsl(var(--gold))] via-[hsl(var(--champagne))] to-[hsl(var(--gold))]"
      aria-hidden="true"
    />
  );
};

export default ScrollProgress;