import Link from "next/link";
import { site } from "@/content";
import { ThemeButton } from "./ThemeButton";

const links = [
  { href: "/work/", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#services", label: "Services" },
  { href: "/writing/", label: "Writing" },
];

/** The yellow top of every page. */
export function Header({ children }: { children?: React.ReactNode }) {
  return (
    <header className="bg-sun text-on-sun">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <nav
          aria-label="Main"
          className="no-print grid grid-cols-[1fr_auto] items-center gap-x-6 py-4 font-semibold md:grid-cols-[1fr_auto_auto]"
        >
          <Link href="/" className="inline-flex min-h-11 items-center text-xl font-bold tracking-tight">
            {site.name}
          </Link>
          <div className="flex items-center gap-1 md:order-last">
            <ThemeButton />
            <Link
              href="/#contact"
              className="inline-flex min-h-11 items-center rounded-full bg-on-sun px-5 text-white hover:underline"
            >
              Write to me
            </Link>
          </div>
          <div className="col-span-2 -mx-2 flex flex-wrap md:col-span-1 md:mx-0">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center px-2 hover:underline md:px-3">
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
        {children}
      </div>
    </header>
  );
}
