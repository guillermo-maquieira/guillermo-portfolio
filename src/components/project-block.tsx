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
        "lovable-glow group flex w-full flex-col overflow-hidden rounded-3xl p-6 text-left text-lovable-ink focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-foreground sm:p-9",
        project.mix,
      )}
    >
      <span className="text-base font-semibold sm:text-lg">{project.capability}</span>
      <span
        aria-hidden="true"
        className="display my-8 -ml-1 origin-left text-[clamp(6.5rem,24vw,13rem)] leading-[0.8] whitespace-nowrap text-background transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none sm:my-10 lg:text-[clamp(7.5rem,12.5vw,12rem)]"
      >
        {project.figure}
      </span>
      <span className="display mt-auto text-[clamp(2rem,4.4vw,3.5rem)]">{project.hook}</span>
      <span className="mt-4 text-lg leading-snug font-medium text-pretty sm:text-xl">
        {project.pitch}
      </span>
      <span className="mt-7 inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-lovable-ink px-6 font-semibold text-background">
        Explore {project.name}
        <ArrowRight
          aria-hidden="true"
          className="size-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
        />
      </span>
    </Link>
  );
}
