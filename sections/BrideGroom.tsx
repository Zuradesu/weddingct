import { wedding } from "@/data/wedding";
import { Section } from "@/components/Section";
import { Reveal } from "@/animations/Reveal";
import { Flower } from "@/illustrations";

type Person = typeof wedding.groom;

function Card({ role, relation, p, tilt }: { role: string; relation: string; p: Person; tilt: string }) {
  return (
    <Reveal>
      <div className={`flex flex-col items-center gap-2 border-2 border-brown/70 bg-white px-8 py-10 text-center ${tilt}`}>
        <p className="font-sans text-xs tracking-[0.3em] text-dusty">{role}</p>
        <p className="font-display text-5xl text-red">{p.nickname}</p>
        <p className="font-serif text-xl">{p.fullname}</p>
        <p className="mt-2 font-serif italic">{relation}</p>
        <p className="font-serif">Bapak {p.father} &amp; Ibu {p.mother}</p>
      </div>
    </Reveal>
  );
}

export function BrideGroom() {
  return (
    <Section id="couple" title="Bride & Groom">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-6 text-center">
        <Reveal><p className="font-serif text-xl italic text-red">Assalamu&apos;alaikum Warahmatullahi Wabarakatuh</p></Reveal>
        <Reveal delay={0.1}><p className="font-serif text-lg">Maha Suci Allah yang telah menciptakan makhluk-Nya berpasang-pasangan. Ya Allah semoga ridho-Mu tercurah mengiringi pernikahan kami.</p></Reveal>
        <div className="mt-6 flex w-full flex-col items-center gap-4">
          <Card role="MEMPELAI PRIA" relation="Putra dari" p={wedding.groom} tilt="w-full rounded-[30px_20px_32px_22px/20px_32px_22px_30px]" />
          <span className="font-display text-4xl text-dusty">&amp;</span>
          <Card role="MEMPELAI WANITA" relation="Putri dari" p={wedding.bride} tilt="w-full rounded-[22px_30px_20px_32px/30px_20px_32px_22px]" />
        </div>
        <Flower className="mt-6 w-8 text-dusty" />
        <Reveal><p className="font-serif text-lg italic">Semoga Allah SWT senantiasa melimpahkan keberkahan dalam pernikahan kami.</p></Reveal>
      </div>
    </Section>
  );
}
