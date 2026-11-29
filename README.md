# Ahmad & Fatimah — Wedding Invitation

Next.js 14, TypeScript, Tailwind, Framer Motion.

    npm install
    npm run dev

## Edit content
Everything lives in `data/wedding.ts`: names, parents, date, events, venue, maps links, verse, gallery, closing text.
Personalised cover: share links as `/?to=Nama%20Tamu`.
Replace `public/images/gallery-*.svg` with real photos (update `gallery` paths) and `public/audio/music.wav` with real music (update `music`).
The calendar derives from `dateISO`.

## RSVP / Wishes backend
Without configuration the form validates and works, but nothing is saved and the UI says so.
Set `NEXT_PUBLIC_RSVP_ENDPOINT` in `.env.local` to an endpoint that accepts `POST` (JSON `{name, attending, guests, message, createdAt}`) and returns on `GET` a JSON array of the same shape.

Supabase: create table `rsvps` (name text, attending bool, guests int, message text, created_at timestamptz default now()), then expose it via a small API route or Edge Function that implements the POST/GET above. Never ship a service-role key to the browser.

## Music
Starts only after the guest taps OPEN INVITATION; the floating button toggles it.
