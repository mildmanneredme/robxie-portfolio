import type { Metadata } from "next";
import { StudioMark } from "@/components/StudioMark";
import { studio, studioApps } from "@/content/studio";

/** A studio text page. The look is in app/studio/studio.css. Pass `app` to end with that app's sign-off. */
export function StudioPage({ title, intro, dated, app, children }: {
  title: string;
  intro: React.ReactNode;
  dated?: boolean;
  app?: string;
  children: React.ReactNode;
}) {
  const signed = studioApps.find((a) => a.slug === app);
  return (
    <article className="studio-page">
      <h1>{title}</h1>
      {dated && <p className="dated">Last updated {studio.policyDate}</p>}
      <div className="lead">{intro}</div>
      {children}
      {signed && (
        <p className="studio-sign">
          <StudioMark hat={signed.hat} />
          <span><b>{signed.name}</b> by {studio.name}</span>
        </p>
      )}
    </article>
  );
}

export function Email({ subject }: { subject?: string }) {
  return (
    <a className="underline underline-offset-[3px]" href={`mailto:${studio.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`}>
      {studio.email}
    </a>
  );
}

export const studioMeta = (title: string, description: string): Metadata => ({
  title: { absolute: `${title} · ${studio.name}` },
  description,
  openGraph: { title: `${title} · ${studio.name}`, description, siteName: studio.name, type: "website" },
});
