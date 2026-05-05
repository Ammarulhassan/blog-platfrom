import type { Metadata } from "next";
import { Playfair_Display, Lora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-lora",
});

export const metadata: Metadata = {
  title: "Waraq — A Poetry Journal",
  description: "Read, write, and share poetry",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${playfair.variable} ${lora.variable} min-h-full flex flex-col`}>
        <Navbar />
        <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-10">{children}</main>
        <footer className="text-center py-6 text-sm" style={{ color: "var(--muted)", borderTop: "1px solid var(--border)" }}>
          © {new Date().getFullYear()} Waraq · Every word matters
        </footer>
      </body>
    </html>
  );
}
