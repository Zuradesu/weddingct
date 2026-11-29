"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Section } from "@/components/Section";
import { backendConfigured, type Rsvp } from "@/lib/rsvp";

export function Wishes({ wishes }: { wishes: Rsvp[] }) {
  return (
    <Section id="wishes" kicker="WORDS FROM YOU" title="Wishes">
      {!backendConfigured && (
        <p className="mb-8 text-center font-sans text-xs text-dusty">Preview mode: wishes shown here exist only in this browser session. Set NEXT_PUBLIC_RSVP_ENDPOINT to load and save real wishes.</p>
      )}
      {wishes.length === 0 && <p className="text-center font-serif text-lg italic">Be the first to send a wish.</p>}
      <div className="mx-auto grid max-w-3xl gap-4 md:grid-cols-2">
        <AnimatePresence>
          {wishes.map((w) => (
            <motion.article key={w.createdAt + w.name} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="rounded-[22px_28px_20px_30px/28px_20px_30px_22px] border-2 border-brown/60 bg-white p-6">
              <p className="font-serif text-lg">{w.message}</p>
              <p className="mt-3 font-display text-xl text-red">{w.name}</p>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </Section>
  );
}
