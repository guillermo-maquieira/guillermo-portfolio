import { createFileRoute } from "@tanstack/react-router";

import { ProjectBlock } from "@/components/project-block";
import { findProject, projects, siteName } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const TITLE = `${siteName} — Web apps, tools and games`;
const DESCRIPTION =
  "Digital products designed, built and online: job data, AI tools, tracking apps and learning games.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const heroScreens = [
  { slug: "job-watcher", className: "left-[-8%] top-[14%] w-[46%] -rotate-6" },
  { slug: "one-week", className: "right-[-8%] top-[14%] w-[46%] rotate-6" },
  { slug: "llm-finder", className: "left-[21%] top-0 w-[58%]" },
];

const navClass =
  "rounded-full px-3 py-2.5 transition-colors hover:bg-signal-foreground hover:text-signal focus-visible:outline-2 focus-visible:outline-signal-foreground sm:px-4";

function Index() {
  return (
    <main>
      <section className="overflow-hidden bg-signal text-signal-foreground">
        <header className="mx-auto flex max-w-[90rem] items-center justify-between gap-3 px-5 py-4 sm:px-8 sm:py-6">
          <p className="display text-lg whitespace-nowrap sm:text-xl">{siteName}</p>
          <nav aria-label="Main" className="-mr-3 flex text-sm font-medium sm:text-base">
            <a href="#capabilities" className={navClass}>
              Capabilities
            </a>
            <a href="#contact" className={cn(navClass, "max-sm:hidden")}>
              Contact
            </a>
          </nav>
        </header>

        <div className="mx-auto max-w-[90rem] px-5 pt-10 text-center sm:px-8 sm:pt-14">
          <h1 className="display mx-auto max-w-[13ch] text-[clamp(2.6rem,8.6vw,8.25rem)]">
            Digital products, from idea to live.
          </h1>
          <p className="mx-auto mt-6 max-w-[40ch] text-lg text-balance leading-snug font-medium sm:text-2xl">
            Web apps, tools and games, designed and built end to end.
          </p>
        </div>

        <div className="relative mx-auto mt-10 h-[33vw] max-h-[34rem] max-w-[90rem] sm:mt-14 sm:h-[31vw]">
          {heroScreens.map((screen) => {
            const project = findProject(screen.slug);
            if (!project?.screens) return null;
            return (
              <div key={screen.slug} className={cn("absolute", screen.className)}>
                <img
                  src={project.screens.image}
                  alt=""
                  width={1400}
                  height={875}
                  fetchPriority={screen.slug === "llm-finder" ? "high" : "auto"}
                  className="rise-in screen-shadow h-auto w-full rounded-lg sm:rounded-2xl"
                />
              </div>
            );
          })}
        </div>
      </section>

      <section
        id="capabilities"
        aria-labelledby="capabilities-title"
        className="mx-auto max-w-[90rem] scroll-mt-4 px-3 py-20 sm:px-5 sm:py-28"
      >
        <h2 id="capabilities-title" className="display text-center text-[clamp(2.5rem,8vw,6rem)]">
          Capabilities
        </h2>
        <ul className="mt-10 flex flex-wrap gap-3 sm:mt-14 sm:gap-4">
          {projects.map((project) => (
            <li key={project.slug} className="flex max-w-full grow">
              <ProjectBlock project={project} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
