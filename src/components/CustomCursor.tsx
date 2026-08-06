"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";

function subscribeFinePointer(callback: () => void) {
  const query = window.matchMedia("(pointer: fine)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  return window.matchMedia("(pointer: fine)").matches;
}

export default function CustomCursor() {
  const hasFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    () => false
  );

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { damping: 30, stiffness: 300, mass: 0.5 });
  const ringY = useSpring(y, { damping: 30, stiffness: 300, mass: 0.5 });
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!hasFinePointer) return;

    const handleMove = (event: globalThis.MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    const handleOver = (event: globalThis.MouseEvent) => {
      const target = (event.target as HTMLElement)?.closest?.(
        "a, button, [data-cursor-hover]"
      );
      if (target) {
        setHovering(true);
        setLabel(target.getAttribute("data-cursor-label"));
      }
    };
    const handleOut = (event: globalThis.MouseEvent) => {
      const related = event.relatedTarget as HTMLElement | null;
      if (!related?.closest?.("a, button, [data-cursor-hover]")) {
        setHovering(false);
        setLabel(null);
      }
    };

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
    };
  }, [hasFinePointer, x, y]);

  if (!hasFinePointer) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-neo-cyan mix-blend-difference"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: label ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full border border-neo-cyan/70 bg-neo-black/40 mix-blend-difference"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: label ? 64 : hovering ? 56 : 30,
          height: label ? 64 : hovering ? 56 : 30,
          opacity: hovering ? 0.95 : 0.5,
        }}
        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
      >
        {label && (
          <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-neo-cyan">
            {label}
          </span>
        )}
      </motion.div>
    </>
  );
}
