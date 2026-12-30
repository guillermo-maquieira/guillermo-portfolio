import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { ProjectBlock } from "@/components/project-block";
import { siteName, findProject, projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const index = projects.findIndex((item) => item.slug === params.slug);
    const project = projects[index];
    const next = projects[(index + 1) % projects.length];
    if (!project || !next) throw notFound();
    return { project, next };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: siteName }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.project.name} — ${siteName}`;
    const description = loaderData.project.summary;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: ProjectNotFound,
  errorComponent: ProjectNotFound,
  component: ProjectPage,
});

function ProjectNotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-5 text-center">
      <h1 className="display text-5xl">This project isn't here</h1>
      <Link to="/" className="rounded-full bg-primary px-6 py-3 text-primary-foreground">
        See all projects
      </Link>
    </main>
  );
}

function ProjectPage() {
  const { project, next } = Route.useLoaderData();
  const { screens, facts } = project;

  return (
    <main>
      <section
        style={{ viewTransitionName: `project-${project.slug}` }}
        className={cn("overflow-hidden", project.tone)}
      >
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
          <Link
            to="/"
            hash="capabilities"
            viewTransition
            className="mt-4 -ml-3 inline-flex min-h-11 items-center gap-2 rounded-full px-3 font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-current sm:mt-6"
          >
            <ArrowLeft aria-hidden="true" className="size-5" />
            All projects
          </Link>

          <div className="flex flex-col items-center pt-8 text-center sm:pt-12">
            <h1 className="display max-w-full text-[clamp(2.4rem,8vw,7.5rem)]">{project.name}</h1>
            <p className="mt-5 max-w-[36ch] text-xl text-balance leading-snug sm:text-2xl">
              {project.summary}
            </p>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-13 items-center gap-2 rounded-full bg-background px-7 text-lg font-semibold text-foreground transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current motion-reduce:transition-none"
            >
              Open the live app
              <ArrowUpRight aria-hidden="true" className="size-5" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          {screens ? (
            <div
              className={cn(
                "relative mx-auto mt-12 mb-14 max-w-6xl sm:mt-16 sm:mb-24",
                screens.phoneImage && "pb-[14%]",
              )}
            >
              <img
                src={screens.image}
                alt={screens.alt}
                width={1400}
                height={875}
                fetchPriority="high"
                className={cn(
                  "screen-shadow h-auto rounded-lg sm:rounded-2xl",
                  screens.phoneImage ? "w-[90%]" : "w-full",
                )}
              />
              {screens.phoneImage && (
                <img
                  src={screens.phoneImage}
                  alt={`${project.name} on a phone`}
                  width={640}
                  height={1385}
                  className="screen-shadow absolute right-0 bottom-0 h-auto w-[25%] rounded-xl sm:rounded-[1.75rem]"
                />
              )}
            </div>
          ) : (
            <div className="h-20 sm:h-28" />
          )}
        </div>
      </section>

      {facts && (
        <section aria-labelledby="facts-title" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-5xl text-center">
            <h2 id="facts-title" className="text-xl font-semibold">
              What it does
            </h2>
            <ul className="mt-6 space-y-5 sm:space-y-7">
              {facts.map((fact) => (
                <li
                  key={fact}
                  className="text-3xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl"
                >
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section
        aria-labelledby="next-title"
        className="mx-auto max-w-[90rem] px-3 pt-5 pb-5 text-center sm:px-5"
      >
        <h2 id="next-title" className="mb-5 text-xl font-semibold">
          Next project
        </h2>
        <ProjectBlock project={next} />
      </section>
    </main>
  );
}
