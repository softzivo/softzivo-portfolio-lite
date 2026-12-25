/**
 * Everything the site says is in this file. The person and the projects are
 * made up: replace them with your own.
 */

export interface Project {
  /** The address of the page: /work/<slug>/ */
  slug: string;
  year: string;
  title: string;
  /** One sentence for the home page. */
  summary: string;
  /** A file in `public/work`, 1200 by 750 pixels. */
  image: string;
  imageAlt: string;
  role: string;
  tools: string[];
  /** Leave out when there is nothing to visit. */
  link?: { label: string; url: string };
  /** Show it on the home page. The rest are on the work page. */
  featured?: boolean;
  story: { heading: string; text: string }[];
}

export const site = {
  /** Where the site will live. Search engines and link previews use it. */
  url: "https://example.com",
  name: "Tove Lindqvist",
  jobTitle: "Backend developer",
  headline: "I build booking systems for the days when the ferry is cancelled.",
  description: "Tove Lindqvist is a backend developer in Gothenburg who builds booking and dispatch systems.",
  city: "Gothenburg, Sweden",
  /** The first stop on the line. Keep it short. */
  now: "Open to new work from March",
  about: [
    "I’m a backend developer in Gothenburg. For nine years I have worked on software for ports, ferries and small freight companies, mostly in C# and TypeScript.",
    "I like systems that people lean on in bad weather: few parts, clear errors, and a paper fallback that somebody has tried.",
  ],
  email: "tove@example.com",
  links: [
    { label: "GitHub", url: "https://github.com/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/" },
  ],
};

/** What you work with, in groups. */
export const toolbox = [
  { group: "Every day", tools: ["C#", ".NET", "TypeScript", "PostgreSQL"] },
  { group: "On the screen", tools: ["React", "Next.js", "Tailwind CSS"] },
  { group: "Keeping it running", tools: ["Docker", "Linux", "GitHub Actions", "Grafana"] },
];

/** Newest first. */
export const experience = [
  {
    from: "2022",
    to: "now",
    title: "Senior backend developer",
    place: "Västhamn Systems",
    text: "I lead the booking and dispatch system used by the harbour desks. Three developers, one database, one shared phone for the nights.",
  },
  {
    from: "2019",
    to: "2022",
    title: "Developer",
    place: "Skärgård Freight",
    text: "Labels, shift plans and berth maps for a small freight company with boats on nine islands.",
  },
  {
    from: "2017",
    to: "2019",
    title: "Junior developer",
    place: "Norra Kajen Studio",
    text: "Web shops and booking pages for local firms. I learned to read a log before asking a question.",
  },
  {
    from: "2014",
    to: "2017",
    title: "Degree in computer science",
    place: "Gothenburg",
    text: "Final project on scheduling small ferries, which decided the rest.",
  },
];

/** What people can hire you for. */
export const services = [
  {
    title: "Build it from the start",
    text: "A booking, dispatch or stock system for a team that has outgrown its spreadsheets.",
    includes: ["A working first version early", "Your data moved over", "A printed fallback, tested"],
  },
  {
    title: "Repair the one you have",
    text: "For a system that works on most days and frightens everyone on the others.",
    includes: ["A list of what breaks, by cost", "Fixes in small steps", "Alerts that mean something"],
  },
  {
    title: "Work beside your team",
    text: "A few days a week with your developers, on design, reviews and the hard parts.",
    includes: ["Pairing and code review", "Database design", "Notes your team keeps"],
  },
];

/** Newest first. */
export const projects: Project[] = [
  {
    slug: "sailing-desk",
    featured: true,
    year: "2026",
    title: "Sailing Desk",
    summary: "One screen where harbour staff see every departure, how full it is, and who to move when one is cancelled.",
    image: "/work/sailing-desk.svg",
    imageAlt: "A list of six departures with a bar for how full each one is. The 09:40 is cancelled.",
    role: "Backend and database, team of three",
    tools: ["C#", ".NET", "PostgreSQL", "React"],
    link: { label: "Visit Sailing Desk", url: "https://example.com/" },
    story: [
      {
        heading: "The problem",
        text: "When a sailing was cancelled, staff phoned passengers from a printed list. Two people at two desks often called the same family, and lorry drivers heard last.",
      },
      {
        heading: "What I did",
        text: "I moved bookings into one database and wrote the part that suggests a new sailing for each vehicle, longest first, because lorries are the hardest to fit. Staff approve the plan and the messages go out together.",
      },
      {
        heading: "How it turned out",
        text: "The desk now handles a cancellation in one sitting, with nobody called twice. The printed list still exists, and the system prints it.",
      },
    ],
  },
  {
    slug: "tide-notes",
    featured: true,
    year: "2024",
    title: "Tide Notes",
    summary: "A small open-source library that turns raw water-level readings into the next safe window for shallow berths.",
    image: "/work/tide-notes.svg",
    imageAlt: "A tide curve over one day with the two safe windows shaded.",
    role: "Author and maintainer",
    tools: ["TypeScript", "Node.js"],
    link: { label: "Read the code", url: "https://github.com/" },
    story: [
      {
        heading: "The problem",
        text: "Every berth has its own depth limit, and every harbour I worked with kept those limits in a different spreadsheet.",
      },
      {
        heading: "What I did",
        text: "I wrote one function that takes readings and a limit and returns the safe windows. It has no dependencies, and its tests use a year of real readings with the sensor gaps left in.",
      },
      {
        heading: "How it turned out",
        text: "It does one thing and changes rarely. The most useful addition, a warning for missing readings, came from a user’s bug report.",
      },
    ],
  },
  {
    slug: "night-watch",
    year: "2023",
    title: "Night Watch",
    summary: "An on-call rota that wakes one person, and only when a morning sailing is at risk.",
    image: "/work/night-watch.svg",
    imageAlt: "A rota with five names and twelve hours. A marker shows who is on call now.",
    role: "Design and backend",
    tools: ["TypeScript", "Node.js", "PostgreSQL"],
    story: [
      {
        heading: "The problem",
        text: "Every alarm went to everyone. People had learned to mute their phones, including on the night it mattered.",
      },
      {
        heading: "What I did",
        text: "I sorted the alarms by one question: does this touch a sailing before eight? Those wake the person on call. The rest wait in a list for the morning.",
      },
      {
        heading: "How it turned out",
        text: "Most nights are now silent, and people trust the phone again when it rings.",
      },
    ],
  },
  {
    slug: "parcel-labels",
    featured: true,
    year: "2022",
    title: "Parcel Labels",
    summary: "A label printer service for an island post office where the connection drops several times a day.",
    image: "/work/parcel-labels.svg",
    imageAlt: "Three printed parcel labels, each with a barcode and a large island code.",
    role: "Sole developer",
    tools: ["C#", "SQLite", "Raspberry Pi"],
    story: [
      {
        heading: "The problem",
        text: "The old service asked a server on the mainland for every label. No connection meant no labels, and the queue went out of the door.",
      },
      {
        heading: "What I did",
        text: "I put a small computer beside the printer. It holds a day’s worth of label numbers, prints without a connection and reports back when it can.",
      },
      {
        heading: "How it turned out",
        text: "Staff stopped noticing when the connection dropped, which was the goal.",
      },
    ],
  },
  {
    slug: "crew-swap",
    year: "2021",
    title: "Crew Swap",
    summary: "Swap a shift by text message. The plan on the wall and the one on the phone finally agree.",
    image: "/work/crew-swap.svg",
    imageAlt: "A week plan from Monday to Friday. Two red shifts are swapping places.",
    role: "Sole developer",
    tools: ["C#", ".NET", "SQLite"],
    story: [
      {
        heading: "The problem",
        text: "Crews swapped shifts by calling each other, and the office found out when the wrong person came aboard.",
      },
      {
        heading: "What I did",
        text: "You text the shift you want to give away. The system asks people who are rested and qualified, and the first yes gets it. No app to install.",
      },
      {
        heading: "How it turned out",
        text: "The office stopped keeping a second plan. The rest rules are now checked every time, not when somebody remembers.",
      },
    ],
  },
  {
    slug: "harbour-map",
    year: "2019",
    title: "Harbour Map",
    summary: "A map of three piers that shows a free berth from across the room.",
    image: "/work/harbour-map.svg",
    imageAlt: "Three piers from above with boats alongside. Dashed outlines mark the free berths.",
    role: "Frontend, with one designer",
    tools: ["TypeScript", "React"],
    story: [
      {
        heading: "The problem",
        text: "Free berths were a column of numbers. Visitors asked, staff looked out of the window.",
      },
      {
        heading: "What I did",
        text: "I drew the harbour as it looks from the office and coloured it from the booking list. It runs on an old television by the door.",
      },
      {
        heading: "How it turned out",
        text: "Skippers read it from outside, through the glass, which nobody had planned.",
      },
    ],
  },
];
