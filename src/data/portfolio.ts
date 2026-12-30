import chargeSurprisePhone from "@/assets/charge-surprise-phone.asset.json";
import chargeSurprise from "@/assets/charge-surprise.asset.json";
import codeAdventPhone from "@/assets/code-advent-phone.asset.json";
import codeAdvent from "@/assets/code-advent.asset.json";
import falsoDilemaPhone from "@/assets/falso-dilema-phone.asset.json";
import falsoDilema from "@/assets/falso-dilema.asset.json";
import fruitMathPhone from "@/assets/fruit-math-phone.asset.json";
import fruitMath from "@/assets/fruit-math.asset.json";
import jobWatcherPhone from "@/assets/job-watcher-phone.asset.json";
import jobWatcher from "@/assets/job-watcher.asset.json";
import llmFinderPhone from "@/assets/llm-finder-phone.asset.json";
import llmFinder from "@/assets/llm-finder.asset.json";
import oneWeek from "@/assets/one-week.asset.json";
import practicasPhone from "@/assets/practicas-de-laboratorio-phone.asset.json";
import practicas from "@/assets/practicas-de-laboratorio.asset.json";

export const siteName = "Portfolio";

export interface Project {
  slug: string;
  name: string;
  url: string;
  /** Colour field classes, from the tokens in styles.css. */
  tone: string;
  /** What the project shows can be built, in a few words. */
  capability: string;
  /** The large, catchy line people click. */
  hook: string;
  summary: string;
  facts?: string[];
  screens?: {
    image: string;
    alt: string;
    phoneImage?: string;
  };
}

/**
 * Every project shown under Capabilities, in order. A new one needs only the required fields.
 * `capability`, `hook`, `summary` and `facts` must describe what the project really does.
 */
export const projects: Project[] = [
  {
    slug: "job-watcher",
    name: "Job Watcher",
    url: "https://job-watcher.lovable.app",
    tone: "bg-sun text-sun-foreground",
    capability: "Self-updating data",
    hook: "Fresh jobs, every hour.",
    screens: {
      image: jobWatcher.url,
      phoneImage: jobWatcherPhone.url,
      alt: "Job Watcher home page, listing job offers in Latin America and Spain",
    },
    summary: "Who is hiring in Latin America and Spain, updated every hour.",
    facts: [
      "Reads companies' public job boards every hour.",
      "Filters offers by country, city, role and contract type.",
      "Open to everyone, with no account needed.",
    ],
  },
  {
    slug: "fruit-math",
    name: "Fruit Math",
    url: "https://fruit-math.lovable.app",
    tone: "bg-leaf text-leaf-foreground",
    capability: "Educational games",
    hook: "Times tables, but juicy.",
    screens: {
      image: fruitMath.url,
      phoneImage: fruitMathPhone.url,
      alt: "Fruit Math start screen with a progress bar and play button",
    },
    summary: "Multiplication practice that plays like a game.",
    facts: [
      "121 levels, from 0 × 0 to 10 × 10.",
      "Each level unlocks the next and earns up to three stars.",
      "Progress is saved on the device.",
    ],
  },
  {
    slug: "charge-surprise",
    name: "Charge Surprise",
    url: "https://charge-surprise.lovable.app",
    tone: "bg-peach text-peach-foreground",
    capability: "Apps with private accounts",
    hook: "Catch the charge that crept up.",
    screens: {
      image: chargeSurprise.url,
      phoneImage: chargeSurprisePhone.url,
      alt: "Charge Surprise home page showing a flagged $29 charge",
    },
    summary: "Spots the charge that costs more than it should.",
    facts: [
      "Each service has the amount you expect to pay.",
      "Any charge more than 10% above it is flagged, with the difference.",
      "Accounts are private: people see only their own charges.",
    ],
  },
  {
    slug: "llm-finder",
    name: "LLM Finder",
    url: "https://llm-finder.lovable.app",
    tone: "bg-night text-night-foreground",
    capability: "AI model comparison",
    hook: "Free AI, one paste away.",
    screens: {
      image: llmFinder.url,
      phoneImage: llmFinderPhone.url,
      alt: "LLM Finder home page with a terminal demonstration",
    },
    summary: "The shortest path to a free AI model.",
    facts: [
      "Compares free models by provider, access and use.",
      "Gives a ready line to paste into macOS, Linux or Windows.",
      "Shows three ways to start: no setup, a free account or one install.",
    ],
  },
  {
    slug: "practicas-de-laboratorio",
    name: "Prácticas de Laboratorio",
    url: "https://practicas-de-laboratorio.lovable.app",
    tone: "bg-wine text-wine-foreground",
    capability: "Integrations",
    hook: "A whole class of code, at a glance.",
    screens: {
      image: practicas.url,
      phoneImage: practicasPhone.url,
      alt: "Table of student repositories with progress and review columns",
    },
    summary: "A whole class of code projects, reviewed in one table.",
    facts: [
      "Reads each student's repository from GitHub.",
      "Turns code and documentation into a progress score.",
      "Gives the teacher a locked mode to edit and approve.",
    ],
  },
  {
    slug: "falso-dilema",
    name: "Falso Dilema",
    url: "https://falso-dilema.lovable.app",
    tone: "bg-sky text-sky-foreground",
    capability: "Quizzes and voting",
    hook: "Pizza or burger? Pick a side.",
    screens: {
      image: falsoDilema.url,
      phoneImage: falsoDilemaPhone.url,
      alt: "Falso Dilema quiz question made of emojis",
    },
    summary: "Emoji dilemmas, and what everyone else chose.",
    facts: [
      "Every question is a set of emojis with two or three answers.",
      "The results show whether you sided with the majority.",
      "Questions are managed from an admin page.",
    ],
  },
  {
    slug: "code-advent",
    name: "Code Advent",
    url: "https://code-advent.lovable.app",
    tone: "bg-berry text-berry-foreground",
    capability: "Bilingual puzzle calendars",
    hook: "Twelve doors. Twelve days of Python.",
    screens: {
      image: codeAdvent.url,
      phoneImage: codeAdventPhone.url,
      alt: "Code Advent home page with a Christmas puzzle calendar",
    },
    summary: "Twelve December days of Python puzzles.",
    facts: [
      "A calendar of 12 doors that unlock by date.",
      "Puzzle stories in Spanish and English.",
      "Two stars per day, and a leaderboard.",
    ],
  },
  {
    slug: "one-week",
    name: "One Week",
    url: "https://one-week.lovable.app",
    tone: "bg-indigo text-indigo-foreground",
    capability: "Weekly planning",
    hook: "Seven days. One screen.",
    screens: {
      image: oneWeek.url,
      alt: "One Week calendar with meetings across seven days",
    },
    summary: "The week's meetings on a single screen.",
    facts: [
      "Shows all seven days side by side.",
      "Each meeting holds who, where, when and why.",
      "Moves between weeks in one click.",
    ],
  },
];

export function findProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
