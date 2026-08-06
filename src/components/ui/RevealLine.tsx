"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_OUT_EXPO } from "@/lib/motion";

type RevealLineProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  /**
   * "inView" (default) animates when scrolled into view — for content below the fold.
   * "mount" animates immediately on render — required for content visible without any
   * scroll (e.g. the Hero), since whileInView's IntersectionObserver can fail to fire
   * for elements that are already in the viewport when no scroll event ever occurs.
   */
  trigger?: "inView" | "mount";
};

export default function RevealLine({
  children,
  delay = 0,
  className = "",
  trigger = "inView",
}: RevealLineProps) {
  const animation = { y: 0, opacity: 1 };
  const motionProps =
    trigger === "mount"
      ? { animate: animation }
      : { whileInView: animation, viewport: { once: true, margin: "-80px" } as const };

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        style={{ willChange: "transform, opacity" }}
        initial={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.85, delay, ease: EASE_OUT_EXPO }}
        {...motionProps}
      >
        {children}
      </motion.span>
    </span>
  );
}
