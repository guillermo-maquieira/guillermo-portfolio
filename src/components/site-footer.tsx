import { Linkedin, Mail } from "lucide-react";

const contactClass =
  "inline-flex size-14 items-center justify-center rounded-full bg-ink-foreground text-ink transition-colors hover:bg-signal hover:text-signal-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink-foreground";

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-[90rem] flex-col items-center gap-8 px-5 py-16 text-center sm:px-8 sm:py-20">
        <div className="flex gap-4">
          <a
            href="https://www.linkedin.com/in/guillermoramiromaquieira"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className={contactClass}
          >
            <Linkedin aria-hidden="true" className="size-6" />
          </a>
          <a href="mailto:guimaq@gmail.com" aria-label="Send an email" className={contactClass}>
            <Mail aria-hidden="true" className="size-6" />
          </a>
        </div>
        <p className="text-sm">© {new Date().getFullYear()} Guillermo Maquieira</p>
      </div>
    </footer>
  );
}
