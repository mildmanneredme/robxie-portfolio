import Link from "next/link";
import { studio } from "@/content/studio";

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="wrap pb-24 pt-8 sm:pt-12">
      <nav aria-label={studio.name} className="mb-12 flex flex-wrap items-center gap-x-6 gap-y-1 border-y border-line py-2">
        <Link href="/studio" className="mr-auto py-2 font-medium">{studio.name}</Link>
        <Link href="/studio" className="py-2 text-ink-2 hover:text-ink">Apps</Link>
        <Link href="/studio/support" className="py-2 text-ink-2 hover:text-ink">Support</Link>
      </nav>
      {children}
    </div>
  );
}
