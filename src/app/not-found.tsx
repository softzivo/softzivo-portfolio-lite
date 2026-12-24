import Link from "next/link";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <Header>
      <main className="min-h-[70vh] pt-16">
        <h1 className="text-5xl leading-none font-bold tracking-tight sm:text-7xl">This page doesn’t exist</h1>
        <p className="mt-6 text-xl">
          The address may have changed.{" "}
          <Link href="/#work" className="font-semibold underline">
            See all work
          </Link>
        </p>
      </main>
    </Header>
  );
}
