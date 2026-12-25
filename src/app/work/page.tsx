import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { ProjectList } from "@/components/ProjectList";
import { projects } from "@/content";

export const metadata: Metadata = {
  title: "Work",
  description: "All projects, newest first.",
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  return (
    <>
      <Header>
        <h1 className="pt-10 pb-12 text-5xl leading-none font-bold tracking-tight sm:pt-16 sm:pb-16 sm:text-7xl">Work</h1>
      </Header>
      <main className="mx-auto w-full max-w-6xl px-5 pt-10 pb-24 sm:px-8">
        <ProjectList projects={projects} />
      </main>
    </>
  );
}
