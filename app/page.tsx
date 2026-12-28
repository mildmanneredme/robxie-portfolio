import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { LoopVideo } from "@/components/LoopVideo";
import { ProjectCard } from "@/components/ProjectCard";
import { Status } from "@/components/Status";
import { getProject, groups, projects, site } from "@/content";
import type { Project } from "@/content/types";

/** Shown large at the top of the page, so it is left out of its group below. */
const FEATURED = "nightingale";

export default function Home() {
  const featured = getProject(FEATURED)!;
  const lumen = getProject("lumen")!;
  const inGroup = (id: Project["group"]) => projects.filter((p) => p.group === id && p !== featured);

  return (
    <>
      <section className="wrap grid items-end gap-x-16 gap-y-7 pb-14 lg:grid-cols-[1fr_25rem] pt-[clamp(3.5rem,8vw,7.5rem)]">
        <h1 className="title-1 max-w-[9.6em]">I build AI products, from idea to launch.</h1>
        <p className="max-w-[28rem] text-ink-2">
          A phone call from Santa. Picture books starring your child. Homes you can walk through from a browser.
          Here are the things I’ve been making, each with a short video of it at work.
        </p>
      </section>

      <section id="work" className="wrap scroll-mt-8">
        <div className="panel p-2.5">
          <div className="relative h-[clamp(17.5rem,44vw,38.75rem)] overflow-hidden rounded-control bg-paper">
            <Image
              src={featured.cover.src}
              alt={featured.cover.alt}
              fill
              priority
              sizes="(min-width: 1312px) 1228px, 100vw"
              className="object-cover object-[50%_45%]"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3 px-3.5 pb-2.5 pt-[1.125rem]">
            <h2 className="title-3">{featured.name}</h2>
            <p className="flex-[1_1_20rem] text-ink-2">{featured.pitch}</p>
            <Status project={featured} />
            <Link href={`/projects/${featured.slug}`} className="btn">View project <Arrow /></Link>
          </div>
        </div>

        <Group {...groups[0]} items={inGroup("live")} />
        <Group {...groups[1]} items={inGroup("dev")} />
        <Group {...groups[2]} items={inGroup("paused")} />
      </section>

      <section id="writing" className="wrap scroll-mt-8 pt-24">
        <div className="panel grid items-center md:grid-cols-2">
          <div className="p-[clamp(1.75rem,4vw,4rem)]">
            <h2 className="title-1 !text-[clamp(2.75rem,5vw,4.5rem)]">{lumen.name}</h2>
            <p className="mt-5 max-w-md text-[1.375rem] leading-[1.45]">{lumen.pitch}</p>
            <p className="mt-3 text-ink-2">{lumen.facts.find((f) => f.label === "Length")?.value}, in a private reading room.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {lumen.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn">
                  {l.label} <Arrow />
                </a>
              ))}
              <Link href="/projects/lumen" className="btn btn-quiet">How it’s being written</Link>
            </div>
          </div>
          <div className="relative h-[clamp(20rem,40vw,33.75rem)]">
            <Image
              src={lumen.loop?.poster ?? lumen.cover.src}
              alt={lumen.cover.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[50%_72%]"
            />
            {lumen.loop && <LoopVideo loop={lumen.loop} className="absolute inset-0 h-full w-full object-cover object-[50%_72%]" />}
          </div>
        </div>
      </section>

      <section id="about" className="mt-24 border-t border-line">
        <div className="wrap grid gap-x-16 gap-y-6 py-[5.5rem] md:grid-cols-[1fr_3fr]">
          <h2 className="title-2">About</h2>
          <div className="max-w-[51rem]">
            <p className="text-[clamp(1.375rem,2.2vw,1.875rem)] leading-[1.4] tracking-[-0.015em]">
              I’m Robert. I like taking an idea all the way: the product, the pipeline behind it, the brand, the
              billing, and the unglamorous reliability work after launch.
            </p>
            <p className="mt-5 max-w-[39rem] text-ink-2">
              Most of what I build pairs generative AI with a careful pipeline around it, so the output is
              something people can trust and pay for.
            </p>
            <a href={site.github} className="btn btn-quiet mt-8">GitHub <Arrow /></a>
          </div>
        </div>
      </section>
    </>
  );
}

/** Rows of two that alternate wide-narrow and narrow-wide. A project left over at the end fills its row. */
function Group({ title, blurb, items }: { title: string; blurb: string; items: Project[] }) {
  return (
    <div className="pt-24">
      <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1.5">
        <h2 className="title-2">{title}</h2>
        <p className="text-ink-2">{blurb}</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-5">
        {items.map((p, i) => {
          const alone = i === items.length - 1 && i % 2 === 0;
          const wide = alone || i % 4 === 0 || i % 4 === 3;
          return (
            <div key={p.slug} className={alone ? "lg:col-span-5" : wide ? "lg:col-span-3" : "lg:col-span-2"}>
              <ProjectCard project={p} wide={wide} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
