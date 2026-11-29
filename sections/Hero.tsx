"use client";
import { wedding } from "@/data/wedding";
import { StaggerText } from "@/animations/StaggerText";
import { Reveal } from "@/animations/Reveal";
import { Floating } from "@/animations/Floating";
import { Flower, Heart, Window } from "@/illustrations";

export function Hero() {
  return (
    <section className="relative mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-6 px-6 py-16 text-center">
      <Floating className="absolute left-4 top-16 w-6 text-red md:left-0" duration={5}><Heart className="w-full" /></Floating>
      <Floating className="absolute right-4 top-28 w-9 text-dusty md:right-0" delay={1} duration={7}><Flower className="w-full" /></Floating>
      <p className="font-sans text-xs tracking-[0.35em]">THE WEDDING OF</p>
      <div className="flex w-full items-end justify-center gap-4 text-brown md:gap-10">
        <div className="w-32 sm:w-40 md:w-52"><Window variant="groom" /></div>
        <div className="w-32 sm:w-40 md:w-52"><Window variant="bride" /></div>
      </div>
      <h1 className="flex flex-col items-center font-display text-5xl leading-tight text-red md:text-6xl">
        <StaggerText text={wedding.groom.nickname} />
        <span className="text-3xl text-dusty">&amp;</span>
        <StaggerText text={wedding.bride.nickname} delay={0.3} />
      </h1>
      <Reveal><p className="font-sans text-sm tracking-[0.3em] text-red">{wedding.dateLong.toUpperCase()}</p></Reveal>
    </section>
  );
}
