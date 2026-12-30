import { createFileRoute } from "@tanstack/react-router";

import { DotWave } from "@/components/dot-wave";
import { ProjectBlock } from "@/components/project-block";
import { projects, siteName } from "@/data/portfolio";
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

const navClass =
  "rounded-full px-3 py-2.5 transition-colors hover:bg-lovable-ink hover:text-background focus-visible:outline-2 focus-visible:outline-foreground sm:px-4";

function Index() {
  return (
    <main>
      <section>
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

        <div className="mx-auto max-w-[90rem] px-5 pt-14 text-center sm:px-8 sm:pt-20">
          <h1 className="display mx-auto max-w-[13ch] text-[clamp(2.6rem,8.6vw,8.25rem)]">
            Digital products, from idea to live.
          </h1>
          <p className="mx-auto mt-6 max-w-[40ch] text-lg text-balance leading-snug font-medium sm:text-2xl">
            Web apps, tools and games, designed and built end to end.
          </p>
        </div>

        <DotWave className="mt-6 block h-60 w-full sm:mt-8 sm:h-88" />
      </section>

      <section
        id="capabilities"
        aria-labelledby="capabilities-title"
        className="mx-auto max-w-[90rem] scroll-mt-4 px-3 pt-10 pb-8 sm:px-5 sm:pt-14"
      >
        <h2 id="capabilities-title" className="display text-center text-[clamp(2.5rem,8vw,6rem)]">
          Capabilities
        </h2>
        <ul className="mt-10 grid gap-3 sm:mt-14 sm:gap-4 lg:grid-cols-2">
          {projects.map((project) => (
            <li key={project.slug} className="flex">
              <ProjectBlock project={project} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
