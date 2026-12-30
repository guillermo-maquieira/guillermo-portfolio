import chargeSurprise from "@/assets/charge-surprise.asset.json";
import codeAdvent from "@/assets/code-advent.asset.json";
import falsoDilema from "@/assets/falso-dilema.asset.json";
import fruitMath from "@/assets/fruit-math.asset.json";
import jobWatcher from "@/assets/job-watcher.asset.json";
import llmFinder from "@/assets/llm-finder.asset.json";
import oneWeek from "@/assets/one-week.asset.json";
import practicas from "@/assets/practicas-de-laboratorio.asset.json";

export interface Project {
  name: string;
  url: string;
  image: string;
  alt: string;
  description: string;
}

export interface Capability {
  title: string;
  description: string;
}

export const capabilities: Capability[] = [
  {
    title: "Live data and automation",
    description:
      "Apps that collect information from public sources and keep themselves up to date.",
  },
  {
    title: "AI, made practical",
    description: "Tools that use AI models, or help people choose one and start using it.",
  },
  {
    title: "Tracking and review",
    description: "Clear tables, scores and alerts that replace checking everything by hand.",
  },
  {
    title: "Learning and play",
    description: "Games, puzzles and quizzes for children, students and groups of friends.",
  },
];

export const projects: Project[] = [
  {
    name: "Job Watcher",
    url: "https://job-watcher.lovable.app",
    image: jobWatcher.url,
    alt: "Job Watcher home page, listing job offers in Latin America and Spain",
    description:
      "Reads companies' public job boards every hour and lists the offers in Latin America and Spain.",
  },
  {
    name: "LLM Finder",
    url: "https://llm-finder.lovable.app",
    image: llmFinder.url,
    alt: "LLM Finder home page with a terminal demonstration",
    description:
      "Compares free AI models and gets you talking to one by pasting a single line into your terminal.",
  },
  {
    name: "Charge Surprise",
    url: "https://charge-surprise.lovable.app",
    image: chargeSurprise.url,
    alt: "Charge Surprise home page showing a flagged $29 charge",
    description:
      "Tracks what each service should cost and flags any charge more than 10% above it.",
  },
  {
    name: "Prácticas de Laboratorio",
    url: "https://practicas-de-laboratorio.lovable.app",
    image: practicas.url,
    alt: "Table of student repositories with progress and review columns",
    description:
      "Scores students' GitHub repositories on code and documentation, so a teacher can review a class in one table.",
  },
  {
    name: "Code Advent",
    url: "https://code-advent.lovable.app",
    image: codeAdvent.url,
    alt: "Code Advent home page with a Christmas puzzle calendar",
    description:
      "A December calendar of Python puzzles for university students, in Spanish and English, with a leaderboard.",
  },
  {
    name: "Fruit Math",
    url: "https://fruit-math.lovable.app",
    image: fruitMath.url,
    alt: "Fruit Math start screen with a progress bar and play button",
    description:
      "Teaches children to multiply with fruit, one level at a time, from 0 × 0 to 10 × 10.",
  },
  {
    name: "Falso Dilema",
    url: "https://falso-dilema.lovable.app",
    image: falsoDilema.url,
    alt: "Falso Dilema quiz question made of emojis",
    description:
      "A quick quiz that turns emojis into impossible choices. Its questions are editable.",
  },
  {
    name: "One Week",
    url: "https://one-week.lovable.app",
    image: oneWeek.url,
    alt: "One Week calendar with meetings across seven days",
    description: "Plans the week's meetings on one screen: who, where, when and why.",
  },
];
