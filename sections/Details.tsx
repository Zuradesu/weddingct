"use client";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { wedding } from "@/data/wedding";
import { Section } from "@/components/Section";
import { Reveal } from "@/animations/Reveal";

export function Details() {
  return (
    <Section id="details" kicker="AKAD & RESEPSI" title="Jadwal Acara">
      <div className="grid gap-8 md:grid-cols-2">
        {wedding.events.map((e, i) => (
          <Reveal key={e.id} delay={i * 0.15}>
            <div className={`flex h-full flex-col items-center gap-3 border-2 border-brown/70 bg-white px-8 py-10 text-center ${i ? "rounded-[22px_30px_20px_32px/30px_20px_32px_22px]" : "rounded-[30px_20px_32px_22px/20px_32px_22px_30px]"}`}>
              <h3 className="font-display text-4xl text-red">{e.title.toUpperCase()}</h3>
              <p className="font-serif text-xl italic">{e.day}</p>
              <p className="font-sans text-sm tracking-[0.2em] text-red">{e.time}</p>
              <p className="mt-3 font-serif text-xl">{e.venue}</p>
              <p className="max-w-xs font-sans text-sm text-dusty">{e.address}</p>
              <motion.a
                href={e.mapsUrl}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-red px-6 py-2.5 font-sans text-xs tracking-[0.25em] text-red"
              >
                <MapPin size={14} /> LOKASI
              </motion.a>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
