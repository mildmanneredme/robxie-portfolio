import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import { BookCover } from "@/components/BookCover";
import { FeatureVideo } from "@/components/FeatureVideo";
import { LoopVideo } from "@/components/LoopVideo";
import { Status } from "@/components/Status";
import { getProject, projects } from "@/content";
import type { Media } from "@/content/types";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.pitch,
    openGraph: { title: `${p.name} — ${p.pitch}`, description: p.summary, images: [{ url: p.cover.src }] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  const i = projects.indexOf(p);
  const nextProject = projects[(i + 1) % projects.length];
  const isBook = p.group === "writing";

  return (
    <article>
      <header className={`wrap pt-10 sm:pt-16 ${isBook ? "grid gap-12 md:grid-cols-[1fr_minmax(0,20rem)] md:items-end" : ""}`}>
        <div>
          <Status project={p} />
          <h1 className="title-1 mt-4">{p.name}</h1>
          <p className="mt-4 max-w-3xl text-[clamp(1.25rem,2.2vw,1.75rem)] leading-[1.4] tracking-[-0.015em] text-ink-2">{p.pitch}</p>
          {p.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {p.links.map((l, n) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={`btn ${n > 0 ? "btn-quiet" : ""}`}>
                  {l.label} <Arrow />
                </a>
              ))}
            </div>
          )}
        </div>
        {isBook && (
          <div className="mx-auto w-56 md:w-full">
            <BookCover project={p} sizes="320px" priority />
          </div>
        )}
      </header>

      {p.video ? (
        <div className="wrap mt-12">
          <FeatureVideo video={p.video} name={p.name} />
        </div>
      ) : !isBook && (
        <div className="wrap mt-12">
          <div className="panel p-2 sm:p-2.5">
            <div
              className="relative overflow-hidden rounded-control bg-paper"
              style={{ aspectRatio: `${p.cover.width} / ${p.cover.height}` }}
            >
              <Image src={p.cover.src} alt={p.cover.alt} fill priority sizes="(min-width: 1312px) 1228px, 100vw" className="object-cover" />
              {p.loop && <LoopVideo loop={p.loop} className="absolute inset-0 h-full w-full object-cover" />}
            </div>
          </div>
        </div>
      )}

      <dl className="wrap mt-12 grid sm:grid-cols-3 sm:gap-x-5">
        {p.facts.map((f) => (
          <div key={f.label} className="flex justify-between gap-4 border-t border-line py-3.5 sm:block">
            <dt className="text-ink-2">{f.label}</dt>
            <dd className="text-right sm:mt-1 sm:text-left">{f.value}</dd>
          </div>
        ))}
      </dl>

      {p.creatorNote && (
        <Section title="A note from the creator">
          <figure>
            <blockquote className="space-y-5 text-[clamp(1.25rem,1.8vw,1.5rem)] leading-[1.5] tracking-[-0.01em]">
              {p.creatorNote.map((para, n) => (
                <p key={para}>
                  {n === 0 && "“"}
                  {para}
                  {n === p.creatorNote!.length - 1 && "”"}
                </p>
              ))}
            </blockquote>
            <figcaption className="mt-6 text-ink-2">Robert Xie</figcaption>
          </figure>
        </Section>
      )}

      <Section title={isBook ? "The story" : "What it does"}>
        <p className="text-[clamp(1.25rem,1.8vw,1.5rem)] leading-[1.5] tracking-[-0.01em]">{p.summary}</p>
        {p.audio?.map((a) => (
          <figure key={a.src} className="panel mt-8 p-5">
            <figcaption className="mb-3">{a.title}</figcaption>
            <audio controls preload="none" src={a.src} className="w-full" />
          </figure>
        ))}
        <h3 className="title-3 mt-12">{isBook ? "Themes" : "Features"}</h3>
        <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
          {p.features.map((f) => (
            <li key={f} className="border-t border-line py-3.5 text-ink-2">{f}</li>
          ))}
        </ul>
      </Section>

      {p.gallery && p.gallery.length > 0 && (
        <div className="wrap mt-24">
          {p.galleryTitle && <h2 className="title-2 mb-7">{p.galleryTitle}</h2>}
          <Gallery items={p.gallery} />
        </div>
      )}

      <Section title={isBook ? "How it’s being written" : "How it’s built"}>
        {p.pipeline && (
          <ol className="panel px-5 py-1 sm:px-7">
            {p.pipeline.map((s) => (
              <li key={s.step} className="grid gap-x-8 gap-y-1 border-t border-line py-[1.125rem] first:border-t-0 sm:grid-cols-[9rem_1fr]">
                <h3 className="title-3">{s.step}</h3>
                <p className="text-ink-2 sm:pt-0.5">{s.detail}</p>
              </li>
            ))}
          </ol>
        )}
        <ul className="mt-10 space-y-4">
          {p.architecture.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <h3 className="title-3 mt-12">{isBook ? "Tools" : "Stack"}</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <li key={s} className="small rounded-control border border-line px-3 py-1.5 text-ink-2">{s}</li>
          ))}
        </ul>
      </Section>

      <Section title="Where it’s at">
        <p className="text-[clamp(1.25rem,1.8vw,1.5rem)] leading-[1.5] tracking-[-0.01em]">{p.now}</p>
        {p.next && (
          <>
            <h3 className="title-3 mt-12">Next up</h3>
            <ul className="mt-4">
              {p.next.map((n) => (
                <li key={n} className="border-t border-line py-3.5 text-ink-2">{n}</li>
              ))}
            </ul>
          </>
        )}
      </Section>

      <nav aria-label="Next project" className="mt-28 border-t border-line">
        <Link href={`/projects/${nextProject.slug}`} className="wrap flex items-center justify-between gap-6 py-9">
          <span>
            <span className="small block text-ink-2">Next project</span>
            <span className="title-2 mt-1 block">{nextProject.name}</span>
          </span>
          <Arrow size={32} />
        </Link>
      </nav>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="wrap mt-24 grid gap-x-16 gap-y-6 md:grid-cols-[1fr_3fr]">
      <h2 className="title-2">{title}</h2>
      <div className="min-w-0 max-w-[51rem]">{children}</div>
    </section>
  );
}

function Gallery({ items }: { items: Media[] }) {
  /** One landscape picture gets the full width instead of a single column. */
  const alone = items.length === 1 && items[0].width > items[0].height;
  return (
    <div className={alone ? "" : "columns-1 gap-5 sm:columns-2 lg:columns-3"}>
      {items.map((m) => (
        <figure key={m.src} className="panel mb-5 break-inside-avoid p-2.5">
          <Image
            src={m.src}
            alt={m.alt}
            width={m.width}
            height={m.height}
            sizes={alone ? "(min-width: 1312px) 1228px, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
            className="w-full rounded-control"
          />
          {m.caption && <figcaption className="small px-2 pb-1 pt-3 text-ink-2">{m.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
