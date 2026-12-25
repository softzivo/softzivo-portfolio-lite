import Link from "next/link";
import { formatDate, type Post } from "@/lib/posts";

export function PostList({ posts, level: Title = "h3" }: { posts: Post[]; level?: "h2" | "h3" }) {
  return (
    <ul className="divide-y-2 divide-ink/15">
      {posts.map((p) => (
        <li key={p.slug} className="group relative grid gap-x-10 gap-y-2 py-8 md:grid-cols-[13rem_1fr]">
          <p className="text-muted">
            {formatDate(p.date)}
            <br />
            {p.minutes} min read
          </p>
          <div>
            <Title className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
              <Link href={`/writing/${p.slug}/`} className="group-hover:underline after:absolute after:inset-0">
                {p.title}
              </Link>
            </Title>
            <p className="mt-2 max-w-prose">{p.summary}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
