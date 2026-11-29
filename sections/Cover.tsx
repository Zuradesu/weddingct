"use client";
import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import { StaggerText } from "@/animations/StaggerText";
import { Floating } from "@/animations/Floating";
import { Button } from "@/components/Button";
import { Flower, Heart } from "@/illustrations";

const pop = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
});

export function Cover({ guest, onOpen }: { guest: string; onOpen: () => void }) {
  return (
    <motion.div className="fixed inset-0 z-50 overflow-y-auto bg-cream" exit={{ opacity: 0, y: -40 }} transition={{ duration: 0.6 }}>
      <Floating className="absolute left-5 top-10 w-6 text-red md:left-24 md:w-9" duration={5}><Heart className="w-full" delay={1.5} /></Floating>
      <Floating className="absolute right-5 top-24 w-9 text-dusty md:right-24 md:w-12" delay={1} duration={7}><Flower className="w-full" delay={1} /></Floating>
      <Floating className="absolute bottom-20 left-6 w-9 text-dusty md:left-28 md:w-12" delay={2} duration={8}><Flower className="w-full" delay={1.5} /></Floating>
      <Floating className="absolute bottom-14 right-6 w-6 text-red md:right-28 md:w-9" delay={0.5} duration={6}><Heart className="w-full" delay={2} /></Floating>

      <div className="relative mx-auto flex min-h-full max-w-xl flex-col items-center justify-center gap-5 px-6 py-12 text-center">
        <motion.p {...pop(0.1)} className="font-sans text-xs tracking-[0.35em] text-brown">THE WEDDING OF</motion.p>
        <h1 className="font-display text-5xl leading-[1.05] text-red sm:text-6xl md:text-7xl">
          <StaggerText text={`${wedding.groom.nickname} & ${wedding.bride.nickname}`} delay={0.3} />
        </h1>
        <motion.div {...pop(1.2)} className="mt-4 flex flex-col items-center gap-2">
          <p className="font-serif text-lg italic">Kepada Yth.</p>
          <p className="font-serif text-lg">Bapak/Ibu/Saudara/i</p>
          <p className="mt-1 rounded-[22px_28px_20px_30px/28px_20px_30px_22px] border-2 border-brown/60 bg-white px-8 py-3 font-display text-3xl text-red">{guest}</p>
          <p className="mt-3 max-w-xs font-sans text-xs text-dusty">Mohon maaf jika ada kesalahan dalam penulisan nama / gelar.</p>
        </motion.div>
        <motion.div {...pop(1.6)}><Button onClick={onOpen}>BUKA UNDANGAN</Button></motion.div>
      </div>
    </motion.div>
  );
}
