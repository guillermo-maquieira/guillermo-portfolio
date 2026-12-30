import { Linkedin, Mail } from "lucide-react";

const contactClass =
  "inline-flex size-11 items-center justify-center rounded-full transition-colors hover:text-lovable-rose focus-visible:outline-2 focus-visible:outline-foreground";

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="flex flex-wrap items-center justify-center gap-x-3 px-5 py-10 text-sm sm:py-12"
    >
      <p>© {new Date().getFullYear()} Guillermo Maquieira</p>
      <div className="flex">
        <a
          href="https://www.linkedin.com/in/guillermoramiromaquieira"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile (opens in a new tab)"
          className={contactClass}
        >
          <Linkedin aria-hidden="true" className="size-4.5" />
        </a>
        <a href="mailto:guimaq@gmail.com" aria-label="Send an email" className={contactClass}>
          <Mail aria-hidden="true" className="size-4.5" />
        </a>
      </div>
    </footer>
  );
}
