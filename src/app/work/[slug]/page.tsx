import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { projects } from "@/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.title, description: project.summary, alternates: { canonical: `/work/${slug}/` } };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <Header>
        <div className="pt-10 pb-40 sm:pt-16 sm:pb-64">
          <h1 className="text-5xl leading-none font-bold tracking-tight sm:text-7xl">{project.title}</h1>
          <p className="mt-6 max-w-2xl text-xl sm:text-2xl">{project.summary}</p>
        </div>
      </Header>

      <main className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1200}
          height={750}
          priority
          className="-mt-28 h-auto w-full rounded-2xl sm:-mt-48"
        />

        <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-[1fr_2fr]">
          <div>
            <dl className="space-y-5">
              <div>
                <dt className="text-muted">Year</dt>
                <dd className="font-semibold">{project.year}</dd>
              </div>
              <div>
                <dt className="text-muted">My part</dt>
                <dd className="font-semibold">{project.role}</dd>
              </div>
              <div>
                <dt className="text-muted">Made with</dt>
                <dd className="font-semibold">{project.tools.join(", ")}</dd>
              </div>
            </dl>
            {project.link && (
              <a
                href={project.link.url}
                className="mt-8 inline-flex min-h-12 items-center rounded-full bg-sun px-6 font-semibold text-on-sun hover:underline"
              >
                {project.link.label}
              </a>
            )}
          </div>
          <div className="max-w-2xl space-y-10">
            {project.story.map((part) => (
              <section key={part.heading}>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{part.heading}</h2>
                <p className="mt-3 text-xl">{part.text}</p>
              </section>
            ))}
          </div>
        </div>

        {next !== project && (
          <p className="mt-20 border-t-[6px] border-line pt-6 text-2xl font-bold sm:text-4xl">
            <Link href={`/work/${next.slug}/`} className="hover:underline">
              Next stop: {next.title}
            </Link>
          </p>
        )}
      </main>
    </>
  );
}
