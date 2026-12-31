export const siteName = "Portfolio";

export interface Project {
  slug: string;
  name: string;
  url: string;
  /** Colours of the card and the page header. */
  mix: "mix-blue" | "mix-pink" | "mix-orange" | "mix-violet";
  /** A few huge characters that stand for the project. */
  figure: string;
  /** What the project shows can be built, in a few words. */
  capability: string;
  /** The large, catchy line people click. */
  hook: string;
  /** Two sentences under the hook, on the card. */
  pitch: string;
  /** One line under the name, on the project page. */
  summary: string;
  /** Extra context on the project page, grounded in its actual features. */
  description: string;
  facts?: string[];
}

/**
 * Every project shown under Capabilities, in order. A new one needs only the required fields.
 * `capability`, `hook`, `summary` and `facts` must describe what the project really does.
 */
export const projects: Project[] = [
  {
    slug: "forms-aggregator",
    name: "Lovable Forms Aggregator",
    url: "https://forms-aggregator.lovable.app",
    mix: "mix-violet",
    figure: "Aa",
    capability: "Department form builders",
    hook: "Every team. Its own forms.",
    pitch:
      "A demo of department-owned request forms. Choose a sample team account, build a form and explore its responses in one workspace.",
    summary: "A hands-on demo of forms organised by department.",
    description:
      "Different question types turn a blank form into a structured request, from short answers to multiple-choice fields. Everything is sample data: this demonstrates the workflow, not a live company system, and submitting a form sends nothing.",
    facts: [
      "Sample accounts open separate department workspaces.",
      "Create and edit forms with seven question types.",
      "Explore sample responses and try filling out a form.",
    ],
  },
  {
    slug: "en-auto",
    name: "En Auto",
    url: "https://en-auto.lovable.app",
    mix: "mix-blue",
    figure: "A→B",
    capability: "Maps and price comparison",
    hook: "Same trip. Different fares.",
    pitch:
      "Enter a pickup and destination to compare estimated Uber, Cabify and DiDi fares. Available options appear cheapest first, in the local currency.",
    summary: "Compare ride estimates before choosing an app.",
    description:
      "The route's distance and driving time feed a comparison using local fare assumptions and typical demand patterns. Price ranges and explanations make uncertainty visible: these are estimates, not live quotes, and the ride apps set the final fare.",
    facts: [
      "Maps the trip and compares the available ride services.",
      "Shows estimated prices, ranges and the basis for each fare.",
      "Available in English and Spanish, with coverage in 16 countries.",
    ],
  },
  {
    slug: "funny-push",
    name: "Funny Push Notification",
    url: "https://funny-push.lovable.app",
    mix: "mix-pink",
    figure: "?!",
    capability: "Creative image tools",
    hook: "Looks like a push. Lands like a joke.",
    pitch:
      "Turn a made-up message into a fake notification image. Pick a brand, write the punchline and copy or save the result.",
    summary: "A playful editor for fake notification images.",
    description:
      "Edit the displayed name, headline, message, date and time while the preview updates. Ready-made examples offer a starting point in English or Spanish. It creates an image for a joke; it does not send real push notifications.",
    facts: [
      "Customise the brand, text, date and time.",
      "Preview the notification, then copy or save its image.",
      "Start from humorous examples in English or Spanish.",
    ],
  },
  {
    slug: "lovable-domains",
    name: "Lovable Domains",
    url: "https://is-available.lovable.app",
    mix: "mix-orange",
    figure: ".app",
    capability: "Domain lookup tools",
    hook: "A name worth checking.",
    pitch:
      "Check a name under .lovable.app before publishing. See whether it appears available, taken or blocked, and explore similar names to copy.",
    summary: "Find a possible .lovable.app name for the next idea.",
    description:
      "A focused lookup turns a project name into a practical next step. The tool checks the address's response and reports uncertainty when it cannot determine a status. It helps explore names, but does not reserve them.",
    facts: [
      "Checks names under .lovable.app.",
      "Reports availability signals or an unknown result.",
      "Suggests alternative names that can be copied.",
    ],
  },
  {
    slug: "job-watcher",
    name: "Job Watcher",
    url: "https://job-watcher.lovable.app",
    mix: "mix-blue",
    figure: "1h",
    capability: "Self-updating data",
    hook: "Fresh jobs, every hour.",
    pitch:
      "Companies' public job boards, read every hour and sorted by country, city, role and contract. No account needed to see who is hiring in Latin America and Spain.",
    summary: "Who is hiring in Latin America and Spain, updated every hour.",
    description:
      "The project brings scattered company job boards into a browsable list. Location, role and contract filters help narrow the search without opening each company's careers page individually.",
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
    mix: "mix-orange",
    figure: "7×8",
    capability: "Educational games",
    hook: "Times tables, but juicy.",
    pitch:
      "121 levels of multiplication, from 0 × 0 to 10 × 10. Every level completed earns stars and unlocks the next one.",
    summary: "Multiplication practice that plays like a game.",
    description:
      "A familiar arithmetic exercise becomes a sequence of small challenges. Unlocking levels and collecting stars give practice a clear sense of progression, while saved progress lets players return where they left off.",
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
    mix: "mix-pink",
    figure: "+10%",
    capability: "Apps with private accounts",
    hook: "Catch the charge that crept up.",
    pitch:
      "Set what each service should cost. Anything more than 10% above it gets flagged, with the exact difference, in a private account.",
    summary: "Spots the charge that costs more than it should.",
    description:
      "Expected prices provide a reference for reviewing recurring service costs. Instead of treating every charge alike, the app highlights the ones that cross the threshold so they are easier to notice and investigate.",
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
    mix: "mix-violet",
    figure: ">_",
    capability: "AI model comparison",
    hook: "Free AI, one paste away.",
    pitch:
      "Free AI models compared by provider, access and use. Copy one line, paste it into the terminal and start asking.",
    summary: "The shortest path to a free AI model.",
    description:
      "The comparison focuses on the practical question of how to get started. Provider, access requirements and intended use sit alongside terminal-ready instructions, making the difference between no setup, an account and an installation clear.",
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
    mix: "mix-orange",
    figure: "100%",
    capability: "Integrations",
    hook: "A whole class of code, at a glance.",
    pitch:
      "Every student's repository, read straight from GitHub and turned into a progress score. The teacher reviews the whole class in one table.",
    summary: "A whole class of code projects, reviewed in one table.",
    description:
      "GitHub repositories become a shared view of laboratory work rather than a collection of separate links. The progress score summarises code and documentation, with teacher review and approval available through a locked editing mode.",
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
    mix: "mix-blue",
    figure: "A/B",
    capability: "Quizzes and voting",
    hook: "Pizza or burger? Pick a side.",
    pitch:
      "Every question is a handful of emojis and an impossible choice. The results reveal who sided with the majority.",
    summary: "Emoji dilemmas, and what everyone else chose.",
    description:
      "A lightweight quiz built around playful choices rather than right answers. Emoji prompts keep each question quick to read, and the results turn individual picks into a comparison with the majority.",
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
    mix: "mix-violet",
    figure: "12",
    capability: "Bilingual puzzle calendars",
    hook: "Twelve doors. Twelve days of Python.",
    pitch:
      "A December calendar of Python puzzles for university students, told in Spanish and English. Two stars a day, and a leaderboard to climb.",
    summary: "Twelve December days of Python puzzles.",
    description:
      "The calendar gives coding practice a daily rhythm: a new door, a story and a Python challenge. Spanish and English versions share the same puzzle format, while stars and the leaderboard make progress visible.",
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
    mix: "mix-pink",
    figure: "7d",
    capability: "Weekly planning",
    hook: "Seven days. One screen.",
    pitch: "Monday to Sunday, side by side. Every meeting shows who, where, when and why.",
    summary: "The week's meetings on a single screen.",
    description:
      "A compact calendar keeps the context of each meeting alongside its time. Moving between weeks preserves the same Monday-to-Sunday view, so the schedule can be read as a whole rather than one appointment at a time.",
    facts: [
      "Shows all seven days side by side.",
      "Each meeting holds who, where, when and why.",
      "Moves between weeks in one click.",
    ],
  },
];
