export type Rsvp = { name: string; attending: boolean; guests: number; message: string; createdAt: string };

const endpoint = process.env.NEXT_PUBLIC_RSVP_ENDPOINT;
export const backendConfigured = Boolean(endpoint);

export async function submitRsvp(entry: Rsvp): Promise<{ saved: boolean }> {
  if (!endpoint) return { saved: false };
  const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(entry) });
  if (!res.ok) throw new Error("RSVP request failed");
  return { saved: true };
}
