import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { PrintButton } from "@/components/PrintButton";
import { experience, projects, site, toolbox } from "@/content";

export const metadata: Metadata = {
  title: "CV",
  description: `The CV of ${site.name}, ready to print.`,
  alternates: { canonical: "/cv/" },
};

const heading = "text-2xl font-bold tracking-tight";

/** Built from the same content as the rest of the site, so it is never out of date. */
export default function CvPage() {
  return (
    <>
      <Header>
        <div className="flex flex-wrap items-end justify-between gap-6 pt-10 pb-12 print:pt-0 print:pb-4">
          <div>
            <h1 className="text-5xl leading-none font-bold tracking-tight sm:text-7xl print:text-4xl">{site.name}</h1>
            <p className="mt-4 text-xl">
              {site.jobTitle}, {site.city}, {site.email}
            </p>
          </div>
          <PrintButton />
        </div>
      </Header>
      <main className="mx-auto w-full max-w-6xl space-y-12 px-5 pt-12 pb-24 sm:px-8 print:space-y-6 print:pt-4 print:pb-0">
        <p className="max-w-3xl text-xl print:text-base">{site.about[0]}</p>

        <section>
          <h2 className={heading}>Experience</h2>
          <ol className="mt-4 space-y-6 print:space-y-3">
            {experience.map((job) => (
              <li key={job.from} className="grid break-inside-avoid gap-x-10 sm:grid-cols-[10rem_1fr] print:grid-cols-[8rem_1fr]">
                <p className="text-muted">
                  {job.from} to {job.to}
                </p>
                <div className="max-w-2xl">
                  <h3 className="font-bold">
                    {job.title}, {job.place}
                  </h3>
                  <p>{job.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className={heading}>Projects</h2>
          <ul className="mt-4 space-y-4 print:space-y-2">
            {projects.map((p) => (
              <li key={p.slug} className="grid break-inside-avoid gap-x-10 sm:grid-cols-[10rem_1fr] print:grid-cols-[8rem_1fr]">
                <p className="text-muted">{p.year}</p>
                <p className="max-w-2xl">
                  <strong>{p.title}.</strong> {p.summary}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={heading}>Tools</h2>
          <dl className="mt-4 space-y-2">
            {toolbox.map((g) => (
              <div key={g.group} className="grid gap-x-10 sm:grid-cols-[10rem_1fr] print:grid-cols-[8rem_1fr]">
                <dt className="text-muted">{g.group}</dt>
                <dd>{g.tools.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </>
  );
}
