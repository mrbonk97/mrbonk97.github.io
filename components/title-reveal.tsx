"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function TitleReveal({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: reduceMotion ? 0 : 0.2,
        duration: reduceMotion ? 0 : 0.4,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}
