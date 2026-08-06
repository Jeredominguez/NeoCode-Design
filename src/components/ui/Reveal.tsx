"use client";

import { motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { EASE_OUT_EXPO } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
};

export default function Reveal({ children, delay = 0, y = 48, className = "" }: RevealProps) {
  const [masked, setMasked] = useState(true);

  return (
    <div className={`h-full ${masked ? "overflow-hidden" : ""} ${className}`}>
      <motion.div
        className="h-full"
        style={{ willChange: "transform, opacity" }}
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, delay, ease: EASE_OUT_EXPO }}
        onAnimationComplete={() => setMasked(false)}
      >
        {children}
      </motion.div>
    </div>
  );
}
