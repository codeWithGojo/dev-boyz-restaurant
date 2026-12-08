import type { Metadata, Viewport } from "next";
import { Gloock, Hanken_Grotesk } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const gloock = Gloock({ weight: "400", subsets: ["latin"], variable: "--font-gloock" });
const hanken = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-hanken" });

export const metadata: Metadata = {
  title: "Dev Boyz | Asian, Nigerian & Wood-Fired Pizza in Asaba",
  description: "Dev Boyz Restaurant & Event Center, Asaba. Asian, Nigerian and Napoli wood-fired cooking, a 350-guest event hall and a Sunday buffet.",
};
export const viewport: Viewport = { themeColor: "#121110" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gloock.variable} ${hanken.variable}`}>
      <body className="grain">{children}</body>
    </html>
  );
}
