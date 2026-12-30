import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function ProjectBlock({ project }: { project: Project }) {
  return (
    <Link
      to="/work/$slug"
      params={{ slug: project.slug }}
      viewTransition
      style={{ viewTransitionName: `project-${project.slug}` }}
      className={cn(
        "group flex w-full flex-col items-center justify-center gap-4 rounded-3xl px-6 py-9 text-center transition-[border-radius] duration-500 ease-out hover:rounded-[5rem] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-foreground motion-reduce:transition-none sm:gap-5 sm:px-10 sm:py-12",
        project.tone,
      )}
    >
      <span className="text-base font-medium sm:text-lg">{project.capability}</span>
      <span className="display text-[clamp(2rem,4.6vw,4.25rem)]">{project.hook}</span>
      <span className="inline-flex items-center gap-2 text-base font-semibold sm:text-lg">
        {project.name}
        <ArrowRight
          aria-hidden="true"
          className="size-5 transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transition-none"
        />
      </span>
    </Link>
  );
}
