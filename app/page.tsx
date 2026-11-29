"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import { MusicToggle } from "@/components/MusicToggle";
import { Cover } from "@/sections/Cover";
import { Hero } from "@/sections/Hero";
import { Surah } from "@/sections/Surah";
import { BrideGroom } from "@/sections/BrideGroom";
import { SaveTheDate } from "@/sections/SaveTheDate";
import { Details } from "@/sections/Details";
import { Gallery } from "@/sections/Gallery";
import { RsvpForm } from "@/sections/Rsvp";
import { Closing } from "@/sections/Closing";

export default function Page() {
  const audio = useRef<HTMLAudioElement>(null);
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [guest, setGuest] = useState("Tamu Undangan");

  useEffect(() => {
    const to = new URLSearchParams(window.location.search).get("to")?.trim();
    if (to) setGuest(to);
  }, []);

  const open = () => {
    setOpened(true);
    audio.current?.play().catch(() => {});
  };
  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {});
    else a.pause();
  };

  return (
    <MotionConfig reducedMotion="user">
      <audio ref={audio} src={wedding.music} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <AnimatePresence mode="wait">
        {!opened ? (
          <Cover key="cover" guest={guest} onOpen={open} />
        ) : (
          <motion.main key="main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            <Hero />
            <Surah />
            <BrideGroom />
            <SaveTheDate />
            <Details />
            <Gallery />
            <RsvpForm />
            <Closing />
            <MusicToggle playing={playing} onToggle={toggle} />
          </motion.main>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
