import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { CopyEmail } from "@/components/CopyEmail";
import { Harbour } from "@/components/Harbour";
import { Header } from "@/components/Header";
import { PostList } from "@/components/PostList";
import { Section } from "@/components/Section";
import { experience, projects, services, site, toolbox } from "@/content";
import { posts } from "@/lib/posts";

export const metadata: Metadata = { alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } } };

export default function Home() {
  return (
    <>
      <Header>
        <h1 className="max-w-4xl pt-10 text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:pt-12 sm:text-6xl lg:text-7xl">
          {site.headline}
        </h1>
        <div className="flex flex-wrap items-center gap-3 pt-8 pb-2">
          <Link
            href="/#work"
            className="inline-flex min-h-12 items-center rounded-full bg-on-sun px-6 font-semibold text-white hover:underline"
          >
            See the work
          </Link>
          <Link
            href="/cv/"
            className="inline-flex min-h-12 items-center rounded-full border-2 border-on-sun px-6 font-semibold hover:underline"
          >
            Read my CV
          </Link>
        </div>
      </Header>
      <div className="bg-sun">
        <Harbour />
      </div>
      {/* The line starts here, in the water, and runs down through every section. */}
      <div className="bg-sea text-on-sea">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="relative pt-3 pb-12 pl-12 text-xl font-semibold sm:pl-20">
            <span aria-hidden="true" className="absolute top-6 bottom-0 left-[11px] w-1.5 bg-sun" />
            <span aria-hidden="true" className="absolute top-3.5 left-0 h-7 w-7 rounded-full border-[6px] border-sun bg-white" />
            {site.now}
          </p>
        </div>
      </div>

      <main>
        <Section id="work" title="Work">
          <ol className="mt-10 space-y-16 sm:space-y-24">
            {projects
              .filter((p) => p.featured)
              .map((p) => (
                <li key={p.slug}>
                  <article className="group relative grid items-center gap-6 lg:grid-cols-[7fr_5fr] lg:gap-12">
                    <Image src={p.image} alt={p.imageAlt} width={1200} height={750} className="h-auto w-full rounded-2xl" />
                    <div>
                      <h3 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
                        <Link href={`/work/${p.slug}/`} className="group-hover:underline after:absolute after:inset-0">
                          {p.title}
                        </Link>
                      </h3>
                      <p className="mt-1 text-muted">{p.year}</p>
                      <p className="mt-4 max-w-prose text-xl">{p.summary}</p>
                      <p className="mt-4 text-muted">{p.tools.join(", ")}</p>
                    </div>
                  </article>
                </li>
              ))}
          </ol>
          <Link
            href="/work/"
            className="mt-14 inline-flex min-h-12 items-center rounded-full bg-sun px-6 font-semibold text-on-sun hover:underline"
          >
            See all {projects.length} projects
          </Link>
        </Section>

        <Section id="about" title="About" tone="panel">
          <div className="mt-8 grid gap-12 lg:grid-cols-[7fr_5fr]">
            <div className="max-w-2xl space-y-4 text-xl">
              {site.about.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <dl className="space-y-6">
              {toolbox.map((g) => (
                <div key={g.group}>
                  <dt className="font-semibold">{g.group}</dt>
                  <dd className="mt-2">
                    <ul className="flex flex-wrap gap-2">
                      {g.tools.map((tool) => (
                        <li key={tool} className="rounded-full bg-canvas px-4 py-1">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="mt-10 space-y-10">
            {experience.map((job) => (
              <li key={job.from} className="relative grid gap-x-10 gap-y-1 md:grid-cols-[13rem_1fr]">
                {/* A small stop on the line, for each job. */}
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 -left-[2.625rem] h-4 w-4 rounded-full bg-line sm:-left-[4.625rem]"
                />
                <p className="text-2xl font-bold tracking-tight">
                  {job.from} to {job.to}
                </p>
                <div className="max-w-2xl">
                  <h3 className="text-2xl font-bold tracking-tight">{job.title}</h3>
                  <p className="text-muted">{job.place}</p>
                  <p className="mt-2">{job.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="services" title="What I can do for you" tone="sea">
          <ul className="mt-10 grid gap-x-10 gap-y-12 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.title}>
                <h3 className="text-2xl font-bold tracking-tight text-sun">{s.title}</h3>
                <p className="mt-3">{s.text}</p>
                <ul className="mt-5 space-y-2">
                  {s.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-sun" />
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="writing" title="Writing">
          <div className="mt-4">
            <PostList posts={posts.slice(0, 3)} />
          </div>
          {posts.length > 3 && (
            <Link href="/writing/" className="mt-6 inline-flex min-h-11 items-center font-semibold underline">
              All posts
            </Link>
          )}
        </Section>

        <Section id="contact" title="Write to me" tone="sun" last>
          <p className="mt-4 max-w-2xl text-xl">
            Tell me what breaks, who it wakes up and when you need it fixed. I answer in English or Swedish.
          </p>
          <p className="mt-8">
            <a href={`mailto:${site.email}`} className="text-3xl font-bold tracking-tight break-words underline decoration-4 sm:text-6xl">
              {site.email}
            </a>
          </p>
          <div className="mt-8">
            <CopyEmail email={site.email} />
          </div>
        </Section>
      </main>
    </>
  );
}
