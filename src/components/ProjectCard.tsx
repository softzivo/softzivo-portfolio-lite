import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content";

export function ProjectCard({ project: p, level: Title = "h3" }: { project: Project; level?: "h2" | "h3" }) {
  return (
    <article className="group relative">
      <Image src={p.image} alt={p.imageAlt} width={1200} height={750} className="h-auto w-full rounded-2xl" />
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <Title className="text-2xl leading-tight font-bold tracking-tight">
          <Link href={`/work/${p.slug}/`} className="group-hover:underline after:absolute after:inset-0">
            {p.title}
          </Link>
        </Title>
        <p className="text-muted">{p.year}</p>
      </div>
      <p className="mt-2">{p.summary}</p>
      <p className="mt-2 text-muted">{p.tools.join(", ")}</p>
    </article>
  );
}
