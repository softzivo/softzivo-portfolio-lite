"use client";

import { useState } from "react";
import type { Project } from "@/content";
import { ProjectCard } from "./ProjectCard";

/** All projects, with one button for each tool that at least two of them use. */
export function ProjectList({ projects }: { projects: Project[] }) {
  const [tool, setTool] = useState<string | null>(null);

  const count = new Map<string, number>();
  for (const name of projects.flatMap((p) => p.tools)) count.set(name, (count.get(name) ?? 0) + 1);
  const tools = [...count].filter(([, n]) => n > 1).map(([name]) => name);
  const shown = tool ? projects.filter((p) => p.tools.includes(tool)) : projects;

  return (
    <>
      <div role="group" aria-label="Show projects made with" className="flex flex-wrap gap-2">
        {[null, ...tools].map((name) => (
          <button
            key={name ?? "all"}
            type="button"
            aria-pressed={tool === name}
            onClick={() => setTool(name)}
            className="min-h-11 cursor-pointer rounded-full bg-panel px-5 font-semibold hover:underline aria-pressed:bg-sun aria-pressed:text-on-sun"
          >
            {name ?? "All"}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {shown.length} projects
      </p>
      <ul className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2">
        {shown.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} level="h2" />
          </li>
        ))}
      </ul>
    </>
  );
}
