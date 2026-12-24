import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Stop } from "@/components/Stop";
import { projects, site } from "@/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// The line is 6 pixels wide and its center is 14 pixels from the left edge, so
// a 28 pixel stop at left-0 sits exactly on it.
const line = "absolute left-[11px] w-1.5 bg-line";

export default function Home() {
  return (
    <>
      <Header>
        <h1 className="max-w-4xl pt-14 pb-14 text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:pt-20 sm:text-7xl lg:text-8xl">
          {site.headline}
        </h1>
        {/* The line starts at "now" on the right, runs left and turns down into the work. */}
        <div className="relative h-28">
          <div className="absolute top-3 right-3.5 bottom-0 left-[11px] rounded-tl-[3rem] border-t-[6px] border-l-[6px] border-on-sun" />
          <span
            aria-hidden="true"
            className="absolute top-px right-0 h-7 w-7 rounded-full border-[6px] border-on-sun bg-white"
          />
          <p className="absolute top-10 right-0 font-semibold">{site.now}</p>
        </div>
      </Header>

      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        <section id="work" aria-label="Work">
          <ol>
            {projects.map((p) => (
              <li key={p.slug} className="relative pt-16 pl-12 sm:pt-24 sm:pl-20">
                <span aria-hidden="true" className={`${line} inset-y-0`} />
                <Stop className="top-[4.35rem] left-0 sm:top-[6.6rem]" />
                <article className="group relative grid gap-6 lg:grid-cols-[5fr_7fr] lg:gap-12">
                  <div>
                    <h2 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
                      <Link href={`/work/${p.slug}/`} className="group-hover:underline after:absolute after:inset-0">
                        {p.title}
                      </Link>
                    </h2>
                    <p className="mt-1 text-muted">{p.year}</p>
                    <p className="mt-4 max-w-prose">{p.summary}</p>
                    <p className="mt-4 text-muted">{p.tools.join(", ")}</p>
                  </div>
                  <Image src={p.image} alt={p.imageAlt} width={1200} height={750} className="h-auto w-full rounded-2xl" />
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="relative pt-16 pl-12 sm:pt-24 sm:pl-20">
          <span aria-hidden="true" className={`${line} inset-y-0`} />
          <Stop className="top-[4.35rem] left-0 sm:top-[6.6rem]" />
          <h2 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">About</h2>
          <div className="mt-4 max-w-2xl space-y-4 text-xl">
            {site.about.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </section>

        <section id="contact" className="relative pt-16 pb-24 pl-12 sm:pt-24 sm:pb-32 sm:pl-20">
          <span aria-hidden="true" className={`${line} top-0 h-20 sm:h-28`} />
          <Stop className="top-[4.35rem] left-0 sm:top-[6.6rem]" />
          <h2 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">Write to me</h2>
          <p className="mt-4">
            <a href={`mailto:${site.email}`} className="text-2xl font-semibold break-words underline decoration-2 sm:text-4xl">
              {site.email}
            </a>
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-8">
            {site.links.map((l) => (
              <li key={l.label}>
                <a href={l.url} className="inline-flex min-h-11 items-center underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
