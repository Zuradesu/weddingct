"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { wedding } from "@/data/wedding";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { Reveal } from "@/animations/Reveal";

export function Gift() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(wedding.gift.number);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }
  return (
    <Section id="gift" kicker="OPTIONAL" title="Wedding Gift">
      <Reveal className="mx-auto flex max-w-sm flex-col items-center gap-2 rounded-[28px_20px_32px_22px/22px_32px_20px_28px] border-2 border-brown/70 bg-white px-8 py-10 text-center">
        <p className="font-sans text-xs tracking-[0.3em] text-dusty">{wedding.gift.bank.toUpperCase()}</p>
        <p className="font-display text-4xl tracking-wider text-red">{wedding.gift.number}</p>
        <p className="font-serif text-lg italic">a.n. {wedding.gift.holder}</p>
        <Button variant="outline" className="mt-4" onClick={copy}>
          {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "COPIED" : "COPY NUMBER"}
        </Button>
      </Reveal>
    </Section>
  );
}
