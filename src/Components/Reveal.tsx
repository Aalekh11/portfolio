import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.18, 0.45, 0.82, 1], [0.1, 0.35, 0.75, 1, 1]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.9, 1], [120, 42, 10, 0, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.55, 0.85, 1], [0.92, 0.96, 0.99, 1.01, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [10, 3, 0, 0]);
  const blur = useTransform(scrollYProgress, [0, 0.18, 0.5, 1], [16, 8, 1, 0]);
  const perspective = useTransform(scrollYProgress, [0, 0.35, 1], [1200, 800, 700]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y, scale, rotateX, filter: `blur(${blur}px)`, transformPerspective: perspective }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
