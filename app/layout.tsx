import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import Cursor from "./components/Cursor";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pritom Das | Web Developer",
  description: "Web developer specializing in custom-coded websites and CMS-based sites using React, Next.js, Tailwind CSS, Node.js, MongoDB, Firebase, and more.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="portfolio" className={`${playfair.variable} ${dmSans.variable} ${jetBrainsMono.variable}`}>
      <body>
        <Cursor />
        {children}
      </body>
    </html>
  );
}
