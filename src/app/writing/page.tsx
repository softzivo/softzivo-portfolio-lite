import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { PostList } from "@/components/PostList";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes from building systems that have to work in bad weather.",
  alternates: { canonical: "/writing/" },
};

export default function WritingPage() {
  return (
    <>
      <Header>
        <div className="pt-10 pb-12 sm:pt-16 sm:pb-16">
          <h1 className="text-5xl leading-none font-bold tracking-tight sm:text-7xl">Writing</h1>
          <p className="mt-5 max-w-2xl text-xl sm:text-2xl">Notes from building systems that have to work in bad weather.</p>
        </div>
      </Header>
      <main className="mx-auto w-full max-w-6xl px-5 pt-4 pb-24 sm:px-8">
        <PostList posts={posts} level="h2" />
      </main>
    </>
  );
}
