import type { Metadata } from "next";
import { Cinzel, Jost } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Restoran Šarm — Vodice | Plava plaža, uz more, cijele godine",
  description:
    "Restoran Šarm na Plavoj plaži u Vodicama (Blata, 22211 Vodice) — riba i plodovi mora, meso s gradela, burgeri i pizza iz peći, natkrivena terasa uz more. Otvoreno svaki dan 08:00–24:00, cijele godine. Rezervacije: +385 91 455 0189.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hr"
      className={`${cinzel.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
