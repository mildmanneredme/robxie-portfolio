import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/types";
import { LoopVideo } from "./LoopVideo";
import { Status } from "./Status";

export function ProjectCard({ project: p, wide = false }: { project: Project; wide?: boolean }) {
  return (
    <Link href={`/projects/${p.slug}`} className="panel panel-link flex h-full flex-col p-2.5">
      <div className="relative h-[clamp(14rem,26vw,23.75rem)] shrink-0 overflow-hidden rounded-control bg-paper">
        <Image
          src={p.cover.src}
          alt={p.cover.alt}
          fill
          sizes={wide ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"}
          className="object-cover"
          style={{ objectPosition: p.cover.position }}
        />
        {p.loop && <LoopVideo loop={p.loop} className="absolute inset-0 h-full w-full object-cover" />}
      </div>
      <div className="px-3.5 pb-4 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <h3 className="title-3">{p.name}</h3>
          <Status project={p} />
        </div>
        <p className="mt-1.5 text-ink-2">{p.pitch}</p>
      </div>
    </Link>
  );
}
