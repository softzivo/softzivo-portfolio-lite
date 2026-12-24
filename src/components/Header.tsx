import Link from "next/link";
import { site } from "@/content";

/** The yellow top of every page. */
export function Header({ children }: { children: React.ReactNode }) {
  return (
    <header className="bg-sun text-on-sun">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <nav aria-label="Main" className="flex flex-wrap items-center justify-between gap-x-8 py-5 font-semibold">
          <Link href="/" className="inline-flex min-h-11 items-center">
            {site.name}
          </Link>
          <div className="flex gap-x-6">
            <Link href="/#work" className="inline-flex min-h-11 items-center hover:underline">
              Work
            </Link>
            <Link href="/#about" className="inline-flex min-h-11 items-center hover:underline">
              About
            </Link>
            <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center hover:underline">
              Email
            </a>
          </div>
        </nav>
        {children}
      </div>
    </header>
  );
}
