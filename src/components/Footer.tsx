import Link from "next/link";
import { site } from "@/content";

export function Footer() {
  return (
    <footer className="no-print mt-auto bg-sea text-on-sea">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 px-5 py-6 sm:px-8">
        <p>
          {site.name}, {site.city}
        </p>
        <ul className="flex flex-wrap gap-x-6">
          {site.links.map((l) => (
            <li key={l.label}>
              <a href={l.url} className="inline-flex min-h-11 items-center hover:underline">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <Link href="/cv/" className="inline-flex min-h-11 items-center hover:underline">
              CV
            </Link>
          </li>
          <li>
            <a href="/feed.xml" className="inline-flex min-h-11 items-center hover:underline">
              RSS
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
