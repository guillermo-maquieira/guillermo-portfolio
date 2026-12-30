import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Linkedin, Mail } from "lucide-react";

import { capabilities, projects } from "@/data/portfolio";

const TITLE = "Portfolio — Web apps, tools and games";
const DESCRIPTION =
  "A portfolio of working web apps: live data, practical AI, tracking tools and learning games.";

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

const contactLinkClass =
  "inline-flex size-11 items-center justify-center rounded-md text-foreground transition-colors hover:bg-secondary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

function Index() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <main>
        <section className="pt-20 pb-16 sm:pt-32 sm:pb-24">
          <h1 className="max-w-[17ch] text-[2.75rem] leading-[1.02] font-semibold tracking-tight text-balance sm:text-7xl">
            I turn ideas into web apps people can use.
          </h1>
          <p className="mt-7 max-w-[46ch] text-lg leading-relaxed text-muted-foreground sm:text-xl">
            From first concept to a published product. Every project on this page is online, so you
            can open it and see for yourself.
          </p>
        </section>

        <section aria-labelledby="capabilities">
          <h2 id="capabilities" className="text-2xl font-semibold tracking-tight">
            What I can do
          </h2>
          <dl className="mt-6 border-t border-foreground">
            {capabilities.map((item) => (
              <div
                key={item.title}
                className="grid gap-1 border-b py-5 md:grid-cols-2 md:gap-10 md:py-6"
              >
                <dt className="text-lg font-medium">{item.title}</dt>
                <dd className="max-w-[52ch] leading-relaxed text-muted-foreground">
                  {item.description}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="projects" className="pt-20 sm:pt-28">
          <h2 id="projects" className="text-2xl font-semibold tracking-tight">
            Projects
          </h2>
          <ul className="mt-6 grid gap-x-10 gap-y-14 md:grid-cols-2 md:gap-y-20">
            {projects.map((project, index) => (
              <li key={project.name}>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-md focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-primary"
                >
                  <div className="overflow-hidden rounded-md border bg-secondary transition-colors group-hover:border-primary">
                    <img
                      src={project.image}
                      alt={project.alt}
                      width={1400}
                      height={875}
                      loading={index < 2 ? "eager" : "lazy"}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <h3 className="text-xl font-semibold tracking-tight transition-colors group-hover:text-primary">
                      {project.name}
                    </h3>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-1 size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                    />
                  </div>
                  <p className="mt-1.5 max-w-[52ch] leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="mt-24 flex items-center justify-between gap-4 border-t border-foreground py-6 sm:mt-32">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Guillermo Maquieira
        </p>
        <div className="-mr-3 flex shrink-0">
          <a
            href="https://www.linkedin.com/in/guillermoramiromaquieira"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className={contactLinkClass}
          >
            <Linkedin aria-hidden="true" className="size-5" />
          </a>
          <a href="mailto:guimaq@gmail.com" aria-label="Send an email" className={contactLinkClass}>
            <Mail aria-hidden="true" className="size-5" />
          </a>
        </div>
      </footer>
    </div>
  );
}
