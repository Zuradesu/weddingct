"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { wedding } from "@/data/wedding";
import { Section } from "@/components/Section";

const radii = [
  "rounded-[28px_20px_32px_22px/22px_32px_20px_28px]",
  "rounded-[20px_32px_22px_30px/30px_22px_32px_20px]",
  "rounded-[32px_22px_28px_20px/20px_28px_22px_32px]",
];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <Section id="gallery" kicker="KENANGAN" title="Galeri Foto">
      <div className="columns-2 gap-4 md:columns-3 md:gap-6">
        {wedding.gallery.map((g, i) => (
          <motion.button
            key={g.src}
            layoutId={`img-${i}`}
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, clipPath: "inset(14% round 40px)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0% round 0px)" }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`mb-4 block w-full overflow-hidden border-2 border-brown/70 md:mb-6 ${radii[i % 3]}`}
          >
            <img src={g.src} alt={g.alt} loading="lazy" className="w-full" />
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-brown/80 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.img
              layoutId={`img-${open}`}
              src={wedding.gallery[open].src}
              alt={wedding.gallery[open].alt}
              className={`max-h-[85vh] max-w-full border-2 border-cream ${radii[open % 3]}`}
            />
            <button aria-label="Tutup" className="absolute right-5 top-5 text-cream"><X size={28} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
