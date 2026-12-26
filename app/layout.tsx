import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import { site } from "@/content";
import { studio } from "@/content/studio";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: { title: site.title, description: site.description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#111213", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body>
        <header className="wrap flex items-center justify-between gap-6 py-4">
          <Link href="/" className="py-2.5 text-lg font-medium tracking-[-0.02em]">
            Robert Xie
          </Link>
          <nav aria-label="Main" className="flex gap-6 text-base">
            <Link href="/#work" className="py-2.5 text-ink-2 hover:text-ink">Work</Link>
            <Link href="/#writing" className="py-2.5 text-ink-2 hover:text-ink">Writing</Link>
            <Link href="/#about" className="py-2.5 text-ink-2 hover:text-ink">About</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="border-t border-line">
          <div className="wrap small flex flex-wrap items-center justify-between gap-x-6 py-5 text-ink-2">
            <span>© {new Date().getFullYear()} Robert Xie</span>
            <Link href="/studio" className="py-2.5 hover:text-ink">{studio.name}: app privacy and support</Link>
            <a href={site.github} className="py-2.5 hover:text-ink">GitHub</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
