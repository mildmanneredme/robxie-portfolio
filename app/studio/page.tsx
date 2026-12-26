import Link from "next/link";
import { StudioMark } from "@/components/StudioMark";
import { Email, studioMeta } from "@/components/StudioPage";
import { studio, studioApps } from "@/content/studio";

export const metadata = studioMeta("Apps", `Apps from ${studio.name}, with their privacy policies and support.`);

export default function Studio() {
  return (
    <>
      <div className="studio-page">
        <h1>{studio.name}</h1>
        <p className="lead">
          The app studio of {studio.owner}. Find the privacy policy and support for each app here.
        </p>
      </div>
      <div className="studio-apps">
        {studioApps.map((app) => (
          <section key={app.slug} className="studio-card">
            <StudioMark hat={app.hat} size={48} />
            <h2>{app.name}</h2>
            <p>{app.pitch}</p>
            <div className="actions">
              {app.pages.map((p) => (
                <Link key={p.path} href={`/studio/${app.slug}/${p.path}`} className="studio-btn quiet">{p.label}</Link>
              ))}
              <Link href={`/studio/support#${app.slug}`} className="studio-btn quiet">Support</Link>
            </div>
          </section>
        ))}
      </div>
      <p className="mt-8">Contact: <Email /></p>
    </>
  );
}
