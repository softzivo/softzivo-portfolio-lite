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
  story: { heading: string; text: string }[];
}

export const site = {
  /** Where the site will live. Search engines and link previews use it. */
  url: "https://example.com",
  name: "Tove Lindqvist",
  jobTitle: "Backend developer",
  headline: "I build booking systems for the days when the ferry is cancelled.",
  description: "Tove Lindqvist is a backend developer in Gothenburg who builds booking and dispatch systems.",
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

/** Newest first. */
export const projects: Project[] = [
  {
    slug: "sailing-desk",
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
    slug: "parcel-labels",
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
];
