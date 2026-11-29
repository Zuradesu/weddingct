"use client";
import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import { Reveal } from "@/animations/Reveal";
import { Heart } from "@/illustrations";

export function Closing() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 pb-32 pt-12 text-center">
      <Reveal><h2 className="font-display text-5xl text-red md:text-6xl">Terima Kasih</h2></Reveal>
      <Reveal delay={0.1}><p className="font-serif text-xl italic md:text-2xl">{wedding.closing}</p></Reveal>
      <Reveal delay={0.2}>
        <p className="font-display text-4xl text-red md:text-5xl">{wedding.groom.nickname} &amp; {wedding.bride.nickname}</p>
        <p className="mt-2 font-sans text-xs tracking-[0.3em]">{wedding.dateLong.toUpperCase()}</p>
      </Reveal>
      <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }} className="mt-4 w-20 text-red">
        <Heart className="w-full" delay={0.4} />
      </motion.div>
    </section>
  );
}
