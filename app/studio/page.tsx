import Link from "next/link";
import { Email, studioMeta } from "@/components/StudioPage";
import { studio, studioApps } from "@/content/studio";

export const metadata = studioMeta("Apps", `Apps from ${studio.name}, with their privacy policies and support.`);

export default function Studio() {
  return (
    <>
      <h1 className="max-w-4xl font-display text-5xl leading-tight tracking-tight sm:text-6xl">{studio.name}</h1>
      <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink-2">
        The app studio of {studio.owner}. Find the privacy policy and support for each app here.
      </p>
      <ul className="mt-14 border-b border-line">
        {studioApps.map((app) => (
          <li key={app.slug} className="grid gap-4 border-t border-line py-8 md:grid-cols-[14rem_1fr] md:gap-12">
            <h2 className="font-display text-3xl tracking-tight">{app.name}</h2>
            <div>
              <p className="max-w-2xl text-lg">{app.pitch}</p>
              <div className="mt-3 flex flex-wrap gap-x-6">
                {app.pages.map((p) => (
                  <Link key={p.path} href={`/studio/${app.slug}/${p.path}`} className="py-2 underline underline-offset-4">
                    {p.label}
                  </Link>
                ))}
                <Link href={`/studio/support#${app.slug}`} className="py-2 underline underline-offset-4">Support</Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-ink-2">Contact: <Email /></p>
    </>
  );
}
