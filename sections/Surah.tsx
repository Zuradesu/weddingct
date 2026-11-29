import { wedding } from "@/data/wedding";
import { Section } from "@/components/Section";
import { Reveal } from "@/animations/Reveal";

export function Surah() {
  const { arabic, translation, source } = wedding.verse;
  return (
    <Section id="surah" title="Sebuah Kisah tentang Cinta">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-8 text-center">
        <Reveal><p dir="rtl" lang="ar" className="font-arabic text-3xl leading-[2.3] text-red md:text-4xl">{arabic}</p></Reveal>
        <Reveal delay={0.15}><p className="font-serif text-lg italic md:text-xl">{translation}</p></Reveal>
        <Reveal delay={0.25}><p className="font-sans text-xs tracking-[0.3em] text-brown">{source}</p></Reveal>
      </div>
    </Section>
  );
}
