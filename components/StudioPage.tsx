import type { Metadata } from "next";
import { studio } from "@/content/studio";

/** Shared look of the studio's text pages. Restyle them all from here. */
export function StudioPage({ title, intro, dated, children }: {
  title: string;
  intro: React.ReactNode;
  dated?: boolean;
  children: React.ReactNode;
}) {
  return (
    <article className="max-w-3xl">
      <h1 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">{title}</h1>
      {dated && <p className="mt-4 text-ink-2">Last updated {studio.policyDate}</p>}
      <div className="mt-6 text-xl leading-relaxed">{intro}</div>
      <div
        className="mt-10 leading-relaxed text-ink-2 [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-4 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:tracking-tight [&_h2]:text-ink [&_h3]:mb-2 [&_h3]:mt-7 [&_h3]:text-lg [&_h3]:font-medium [&_h3]:text-ink [&_li]:mt-2 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-4 [&_strong]:font-medium [&_strong]:text-ink [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6"
      >
        {children}
      </div>
    </article>
  );
}

export function Email({ subject }: { subject?: string }) {
  return (
    <a className="break-words underline underline-offset-4" href={`mailto:${studio.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`}>
      {studio.email}
    </a>
  );
}

export const studioMeta = (title: string, description: string): Metadata => ({
  title: { absolute: `${title} · ${studio.name}` },
  description,
  openGraph: { title: `${title} · ${studio.name}`, description, siteName: studio.name, type: "website" },
});
