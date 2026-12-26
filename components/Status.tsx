import type { Project } from "@/content/types";

/** A filled dot is live, a ring is still in progress. */
export function Status({ project }: { project: Project }) {
  return (
    <span className="small inline-flex shrink-0 items-center gap-2">
      <span
        aria-hidden
        className={`h-2 w-2 shrink-0 rounded-full ${project.group === "live" ? "bg-ink" : "border-[1.5px] border-ink-2"}`}
      />
      {project.status}
    </span>
  );
}
