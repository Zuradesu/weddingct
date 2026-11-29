import { Reveal } from "@/animations/Reveal";

export function Section({ id, kicker, title, children }: { id: string; kicker?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-6 py-20 md:py-32">
      <Reveal className="mb-12 text-center md:mb-16">
        {kicker && <p className="mb-2 font-sans text-xs tracking-[0.35em] text-brown">{kicker}</p>}
        <h2 className="font-display text-5xl text-red md:text-6xl">{title}</h2>
      </Reveal>
      {children}
    </section>
  );
}
