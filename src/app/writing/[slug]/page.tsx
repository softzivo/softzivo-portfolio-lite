import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { formatDate, posts } from "@/lib/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/writing/${slug}/` },
    openGraph: { type: "article", publishedTime: post.date },
  };
}

export default async function PostPage({ params }: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const post = posts[index];
  const next = posts[(index + 1) % posts.length];

  return (
    <>
      <Header>
        <div className="mx-auto max-w-3xl pt-10 pb-12 sm:pt-16 sm:pb-16">
          <h1 className="text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-7xl">{post.title}</h1>
          <p className="mt-6">
            <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.minutes} min read
          </p>
        </div>
      </Header>
      <main className="mx-auto w-full max-w-6xl px-5 pt-12 pb-24 sm:px-8">
        <div className="mx-auto max-w-3xl">
          {/* The HTML comes from the Markdown files in this project, not from visitors. */}
          <article className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
          {next !== post && (
            <p className="mt-20 border-t-[6px] border-line pt-6 text-2xl font-bold sm:text-3xl">
              <Link href={`/writing/${next.slug}/`} className="hover:underline">
                Read next: {next.title}
              </Link>
            </p>
          )}
        </div>
      </main>
    </>
  );
}
