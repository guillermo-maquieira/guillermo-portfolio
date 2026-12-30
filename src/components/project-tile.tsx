import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ProjectTileProps {
  project: Project;
  /** Fills the row whatever the project's own size is. */
  full?: boolean;
}

export function ProjectTile({ project, full = false }: ProjectTileProps) {
  const wide = full || project.size === "wide" || !project.phoneImage;

  return (
    <Link
      to="/work/$slug"
      params={{ slug: project.slug }}
      viewTransition
      style={{ viewTransitionName: `project-${project.slug}` }}
      className={cn(
        "group relative flex h-[27rem] flex-col overflow-hidden rounded-3xl focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-foreground sm:h-[34rem]",
        project.tone,
        wide && "sm:col-span-2",
      )}
    >
      <div className="flex items-start justify-between gap-4 p-6 sm:p-8">
        <div className="min-w-0">
          <h3 className={cn("display text-3xl", wide && "sm:text-5xl")}>{project.name}</h3>
          <p className="mt-3 max-w-[34ch] text-base leading-snug sm:text-lg">{project.summary}</p>
        </div>
        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-background text-foreground transition-transform duration-500 ease-out group-hover:-rotate-45 motion-reduce:transition-none">
          <ArrowRight aria-hidden="true" className="size-5" />
        </span>
      </div>
      <div className="flex min-h-0 flex-1 justify-center px-6 sm:px-8">
        <img
          src={wide ? project.image : project.phoneImage}
          alt={project.alt}
          width={wide ? 1400 : 640}
          height={wide ? 875 : 1385}
          loading="lazy"
          className={cn(
            "screen-shadow h-auto self-start transition-transform duration-700 ease-out group-hover:-translate-y-5 motion-reduce:transition-none",
            wide
              ? "w-full max-w-[56rem] rounded-xl group-hover:scale-[1.02]"
              : "w-60 rounded-[1.75rem] group-hover:-rotate-3 sm:w-68",
          )}
        />
      </div>
    </Link>
  );
}
