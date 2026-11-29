"use client";
import { motion } from "framer-motion";

export function Floating({ children, className, delay = 0, duration = 6 }: { children: React.ReactNode; className?: string; delay?: number; duration?: number }) {
  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none ${className ?? ""}`}
      animate={{ y: [0, -10, 0], rotate: [-3, 3, -3] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}
