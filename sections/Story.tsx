"use client";
import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import { Section } from "@/components/Section";
import { Heart } from "@/illustrations";

export function Story() {
  return (
    <Section id="story" kicker="HOW IT BEGAN" title="Our Story">
      <div className="relative mx-auto max-w-2xl">
        <div className="absolute bottom-0 left-4 top-0 border-l-2 border-dotted border-dusty md:left-1/2" />
        {wedding.story.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, x: i % 2 ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className={`relative mb-12 pl-14 last:mb-0 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12 md:text-right"}`}
          >
            <span className={`absolute left-0 top-0 grid h-8 w-8 place-items-center bg-cream text-red md:left-auto ${i % 2 ? "md:-left-4" : "md:-right-4"}`}>
              <Heart className="h-6 w-6" />
            </span>
            <p className="font-sans text-xs tracking-[0.25em] text-dusty">{s.date.toUpperCase()}</p>
            <h3 className="font-display text-3xl text-red">{s.title}</h3>
            <p className="mt-1 font-serif text-lg">{s.text}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
