"use client";
import { useEffect, useRef } from "react";
import { animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import { wedding } from "@/data/wedding";
import { Section } from "@/components/Section";
import { DrawPath, Rings } from "@/illustrations";

const FLIGHT = "M10 100C60 10 120 130 180 70S260 10 290 40";

function FlightPath() {
  const ref = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const plane = useRef<SVGGElement>(null);
  const inView = useInView(ref, { margin: "-80px" });

  useEffect(() => {
    const p = path.current, g = plane.current;
    if (!inView || !p || !g) return;
    const len = p.getTotalLength();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const place = (v: number) => {
      const a = p.getPointAtLength(v * len);
      const b = p.getPointAtLength(Math.min(len, v * len + 1));
      g.setAttribute("transform", `translate(${a.x} ${a.y}) rotate(${(Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI})`);
    };
    if (reduced) { place(1); return; }
    const controls = animate(0, 1, { duration: 6, ease: "easeInOut", repeat: Infinity, repeatDelay: 1.5, onUpdate: place });
    return () => controls.stop();
  }, [inView]);

  return (
    <svg ref={ref} viewBox="0 0 300 140" className="w-full max-w-sm text-brown" aria-hidden>
      <path ref={path} d={FLIGHT} fill="none" stroke="#B58C77" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 7" />
      <g ref={plane}>
        <path d="M-10 0L10 0M-4 0L-10 -8M2 0L-6 8M10 0L4 -3M10 0L4 3" fill="none" stroke="#A52320" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

function Calendar() {
  const [year, month, day] = wedding.dateISO.split("-").map(Number);
  const first = new Date(year, month - 1, 1).getDay();
  const total = new Date(year, month, 0).getDate();
  const label = new Date(year, month - 1, 1).toLocaleString("id", { month: "long", year: "numeric" });
  const cells = [...Array(first).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)];
  return (
    <div className="w-full max-w-xs rounded-[28px_22px_30px_20px/22px_30px_20px_28px] border-2 border-brown/70 bg-white px-5 py-6">
      <p className="mb-4 text-center font-sans text-xs tracking-[0.3em] text-red">{label.toUpperCase()}</p>
      <div className="grid grid-cols-7 gap-y-2 text-center font-sans text-sm">
        {["M", "S", "S", "R", "K", "J", "S"].map((d, i) => <span key={i} className="text-dusty">{d}</span>)}
        {cells.map((c, i) => (
          <span key={i} className={`relative grid h-9 place-items-center ${c === day ? "text-red" : ""}`}>
            {c === day && (
              <svg viewBox="0 0 24 24" className="absolute inset-0 m-auto h-9 w-9 text-red" aria-hidden>
                <DrawPath d="M12 21C5 15.5 2 11.5 3 7.5C4 3.5 9.5 3 12 7.5C14.5 2.5 21 4 21 8.5C21 12.5 17 16.5 12 21Z" duration={1.2} delay={0.5} />
              </svg>
            )}
            <span className="relative">{c}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function SaveTheDate() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);
  return (
    <Section id="save" kicker={wedding.dateShort} title="SAVE THE DATE">
      <div ref={ref} className="flex flex-col items-center gap-12 md:flex-row md:justify-center md:gap-24">
        <div className="flex flex-col items-center gap-8">
          <motion.div style={{ y }} className="w-44 text-brown md:w-56"><Rings className="w-full" /></motion.div>
          <FlightPath />
        </div>
        <Calendar />
      </div>
    </Section>
  );
}
