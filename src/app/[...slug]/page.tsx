import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Article } from "@/components/article";
import { getAllSlugs, getPage } from "@/content/pages";

type Props = {
  params: Promise<{ slug: string[] }>;
};

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug: slug.split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug.join("/"));

  if (!page) {
    return { title: "Not found" };
  }

  return {
    title: page.title,
    description: page.description,
  };
}

export default function ContentPage({ params }: Props) {
  return (
    <Suspense fallback={<ArticleFallback />}>
      <ContentBody params={params} />
    </Suspense>
  );
}

async function ContentBody({ params }: Props) {
  const { slug } = await params;
  const page = getPage(slug.join("/"));

  if (!page) {
    notFound();
  }

  return <Article page={page} slug={slug.join("/")} />;
}

function ArticleFallback() {
  return (
    <div className="mx-auto w-full max-w-6xl animate-pulse px-4 py-8 sm:px-6">
      <div className="mb-8 aspect-[16/9] rounded-[1.75rem] bg-line" />
      <div className="h-3 w-20 rounded-full bg-line" />
      <div className="mt-4 h-10 max-w-md rounded-full bg-line" />
      <div className="mt-6 h-24 max-w-xl rounded-3xl bg-line/70" />
    </div>
  );
}
