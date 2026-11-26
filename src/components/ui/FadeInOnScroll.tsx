"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface FadeInOnScrollProps {
  children: ReactNode;
  id?: string;
  title?: string;
  className?: string;
  delay?: number;
  y?: number;
}

export function FadeInOnScroll({
  children,
  id,
  title,
  className = "",
  delay = 0,
  y = 14,
}: FadeInOnScrollProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div id={id} title={title} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      id={id}
      title={title}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.36,
        delay: Math.min(delay, 0.2),
        ease: [0.23, 1, 0.32, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
