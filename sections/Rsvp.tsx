"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { backendConfigured, submitRsvp, type Rsvp } from "@/lib/rsvp";

const field = "w-full rounded-[14px_18px_12px_16px] border-2 border-brown/60 bg-white px-4 py-3 font-sans text-sm text-brown outline-none focus:border-red";

export function RsvpForm({ onSubmitted }: { onSubmitted?: (r: Rsvp) => void }) {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no" | "">("");
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "saved" | "local" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Mohon isi nama Anda.";
    if (!attending) next.attending = "Mohon pilih konfirmasi kehadiran.";
    if (attending === "yes" && (guests < 1 || guests > wedding.rsvp.maxGuests)) next.guests = `Jumlah tamu antara 1 dan ${wedding.rsvp.maxGuests}.`;
    setErrors(next);
    if (Object.keys(next).length) return;

    const entry: Rsvp = { name: name.trim(), attending: attending === "yes", guests: attending === "yes" ? guests : 0, message: message.trim(), createdAt: new Date().toISOString() };
    setStatus("sending");
    try {
      const { saved } = await submitRsvp(entry);
      onSubmitted?.(entry);
      setStatus(saved ? "saved" : "local");
    } catch {
      setStatus("error");
    }
  }

  const done = status === "saved" || status === "local";
  return (
    <Section id="rsvp" kicker="KONFIRMASI KEHADIRAN" title="RSVP">
      <div className="mx-auto max-w-md">
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div key="done" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px_20px_32px_22px/22px_32px_20px_28px] border-2 border-brown/70 bg-white p-8 text-center">
              <p className="font-display text-3xl text-red">Terima kasih!</p>
              <p className="mt-2 font-serif text-lg">
                {status === "saved" ? "Konfirmasi Anda telah tersimpan." : "Backend belum dikonfigurasi: konfirmasi Anda belum tersimpan di mana pun. Isi NEXT_PUBLIC_RSVP_ENDPOINT untuk mengaktifkan penyimpanan."}
              </p>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0 }} className="flex flex-col gap-5">
              <label className="flex flex-col gap-1.5 font-sans text-xs tracking-[0.2em]">
                NAMA TAMU
                <input className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
                {errors.name && <span className="tracking-normal text-red">{errors.name}</span>}
              </label>
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-1.5 font-sans text-xs tracking-[0.2em]">APAKAH ANDA AKAN HADIR?</legend>
                <div className="grid grid-cols-2 gap-3">
                  {([["yes", "Insyaallah hadir"], ["no", "Berhalangan hadir"]] as const).map(([v, l]) => (
                    <button type="button" key={v} onClick={() => setAttending(v)} aria-pressed={attending === v}
                      className={`rounded-[14px_18px_12px_16px] border-2 px-3 py-3 font-sans text-sm ${attending === v ? "border-red bg-red text-white" : "border-brown/60 bg-white"}`}>
                      {l}
                    </button>
                  ))}
                </div>
                {errors.attending && <span className="font-sans text-xs text-red">{errors.attending}</span>}
              </fieldset>
              {attending === "yes" && (
                <label className="flex flex-col gap-1.5 font-sans text-xs tracking-[0.2em]">
                  JUMLAH TAMU
                  <input type="number" min={1} max={wedding.rsvp.maxGuests} className={field} value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
                  {errors.guests && <span className="tracking-normal text-red">{errors.guests}</span>}
                </label>
              )}
              <label className="flex flex-col gap-1.5 font-sans text-xs tracking-[0.2em]">
                UCAPAN & DOA (OPSIONAL)
                <textarea rows={4} className={field} value={message} onChange={(e) => setMessage(e.target.value)} />
              </label>
              {!backendConfigured && <p className="font-sans text-xs text-dusty">Mode pratinjau: backend belum dikonfigurasi, jadi konfirmasi tidak disimpan.</p>}
              {status === "error" && <p className="font-sans text-xs text-red">Terjadi kesalahan. Silakan coba lagi.</p>}
              <Button type="submit" disabled={status === "sending"}>{status === "sending" ? "MENGIRIM..." : "KIRIM RSVP"}</Button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}
