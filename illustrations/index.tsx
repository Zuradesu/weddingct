"use client";
import { motion } from "framer-motion";

const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function DrawPath({ d, delay = 0, duration = 1.4, loop = false }: { d: string; delay?: number; duration?: number; loop?: boolean }) {
  return (
    <motion.path
      d={d}
      {...line}
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: !loop }}
      transition={{ duration, delay, ease: "easeInOut" }}
    />
  );
}

export function Heart({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <DrawPath d="M12 21C5 15.5 2 11.5 3 7.5C4 3.5 9.5 3 12 7.5C14.5 2.5 21 4 21 8.5C21 12.5 17 16.5 12 21Z" delay={delay} />
    </svg>
  );
}

export function Flower({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 60 100" className={className} aria-hidden>
      {[0, 72, 144, 216, 288].map((r) => (
        <g key={r} transform={`rotate(${r} 30 30)`}>
          <DrawPath d="M30 28C19 12 41 12 30 28" delay={delay} duration={0.9} />
        </g>
      ))}
      <g className="text-red"><DrawPath d="M27 30a3 3 0 1 0 6 0a3 3 0 1 0-6 0" delay={delay + 0.4} duration={0.6} /></g>
      <DrawPath d="M30 36C28 60 34 78 30 98" delay={delay + 0.3} />
      <DrawPath d="M31 70C44 62 50 66 52 60C44 74 36 76 31 70Z" delay={delay + 0.6} duration={0.8} />
    </svg>
  );
}

export function Rings({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} aria-hidden>
      <DrawPath d="M20 46a22 22 0 1 0 44 0a22 22 0 1 0-44 0" />
      <DrawPath d="M56 46a22 22 0 1 0 44 0a22 22 0 1 0-44 0" delay={0.3} />
      <g className="text-red"><DrawPath d="M42 22L47 14L52 22L47 28Z" delay={1} duration={0.8} /></g>
    </svg>
  );
}

export function Window({ variant, className }: { variant: "groom" | "bride"; className?: string }) {
  const groom = variant === "groom";
  return (
    <svg viewBox="-12 0 184 200" className={className} role="img" aria-label={groom ? "Groom portrait" : "Bride portrait"}>
      <DrawPath d="M14 190V80C14 36 46 12 80 12C114 12 146 36 146 80V190Z" duration={1.6} />
      <DrawPath d="M21 186V83C21 43 48 19 80 19C112 19 139 43 139 83V186" delay={0.3} duration={1.4} />
      <DrawPath d="M6 191H154" delay={0.6} />
      <DrawPath d="M14 84L-6 96V178L14 188" delay={0.8} duration={0.9} />
      <DrawPath d="M146 84L166 96V178L146 188" delay={0.8} duration={0.9} />
      <DrawPath d="M58 102C58 82 102 82 102 102C102 124 58 124 58 102Z" delay={1} />
      <DrawPath d="M34 186C36 152 56 142 80 142C104 142 124 152 126 186" delay={1.2} />
      {groom ? (
        <DrawPath d="M58 98C56 76 104 74 102 98C92 88 70 88 58 98" delay={1.4} />
      ) : (
        <>
          <DrawPath d="M56 104C50 70 110 70 104 104M56 104C54 130 58 140 62 146M104 104C106 130 102 140 98 146" delay={1.4} duration={1.6} />
          <g className="text-red"><DrawPath d="M96 80a5 5 0 1 0 10 0a5 5 0 1 0-10 0" delay={2} duration={0.6} /></g>
        </>
      )}
      <g className="text-red">
        <DrawPath d={groom ? "M72 142L80 158L88 142" : "M68 144C74 152 86 152 92 144"} delay={1.8} duration={0.8} />
      </g>
    </svg>
  );
}
