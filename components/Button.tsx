"use client";
import { motion, type HTMLMotionProps } from "framer-motion";

export function Button({ variant = "solid", className = "", ...props }: HTMLMotionProps<"button"> & { variant?: "solid" | "outline" }) {
  const tone = variant === "solid" ? "bg-red text-white" : "bg-transparent text-red";
  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className={`inline-flex items-center justify-center gap-2 rounded-full border-2 border-red px-7 py-3 font-sans text-xs tracking-[0.25em] disabled:opacity-50 ${tone} ${className}`}
      {...props}
    />
  );
}
