import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { marked } from "marked";

export interface Post {
  /** The file name without `.md`, and the address: /writing/<slug>/ */
  slug: string;
  title: string;
  /** Year-month-day */
  date: string;
  summary: string;
  html: string;
  minutes: number;
}

const folder = join(process.cwd(), "src/posts");

function readPost(file: string): Post {
  const source = readFileSync(join(folder, file), "utf8").replaceAll("\r\n", "\n");
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${file} must start with title, date and summary between two --- lines.`);

  const [, head, body] = match;
  const field = (name: string) => {
    const value = head.match(new RegExp(`^${name}:\\s*(.+)$`, "m"))?.[1].trim();
    if (!value) throw new Error(`${file} has no ${name}.`);
    return value;
  };

  return {
    slug: file.replace(/\.md$/, ""),
    title: field("title"),
    date: field("date"),
    summary: field("summary"),
    html: marked.parse(body, { async: false }),
    minutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)),
  };
}

/** Every Markdown file in `src/posts`, newest first. */
export const posts: Post[] = readdirSync(folder)
  .filter((file) => file.endsWith(".md"))
  .map(readPost)
  .sort((a, b) => b.date.localeCompare(a.date));

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
