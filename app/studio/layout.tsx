import type { Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import Link from "next/link";
import { studio } from "@/content/studio";
import "./studio.css";

const serif = Fraunces({ subsets: ["latin"], variable: "--font-studio-serif", axes: ["SOFT", "WONK"] });
const sans = Inter({ subsets: ["latin"], variable: "--font-studio-sans" });

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f4" },
    { media: "(prefers-color-scheme: dark)", color: "#121110" },
  ],
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`studio ${serif.variable} ${sans.variable}`}>
      <div className="studio-head">
        <Link href="/studio">
          <picture>
            <source srcSet="/studio/lockup-on-dark.svg" media="(prefers-color-scheme: dark)" />
            <img src="/studio/lockup.svg" alt={studio.name} width={253} height={36} />
          </picture>
        </Link>
        <nav aria-label={studio.name}>
          <Link href="/studio">Apps</Link>
          <Link href="/studio/support">Support</Link>
        </nav>
      </div>
      {children}
      <div className="studio-foot">
        <span>© {new Date().getFullYear()} {studio.name}</span>
        <Link href="/">{studio.owner}’s portfolio</Link>
      </div>
    </div>
  );
}
