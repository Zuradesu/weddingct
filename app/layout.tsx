import type { Metadata, Viewport } from "next";
import { Amiri, Caveat_Brush, Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Caveat_Brush({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-serif" });
const arabic = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-arabic" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "The Wedding Of — 20.09.2026",
  description: "Undangan pernikahan.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#FBF9F0" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${serif.variable} ${sans.variable} ${arabic.variable}`}>
      <body className="font-serif antialiased">{children}</body>
    </html>
  );
}
