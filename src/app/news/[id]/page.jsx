// src/app/news/[id]/page.jsx
import React from "react";
import articles from "../../../data/articles.json";
import ImageWithFallback from "../../../components/ImageWithFallback";
import RightSidebar from "../../../components/RightSidebar";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { id } = await params;
  return {
    title: `Article ${id} | News Website`,
    description: "Read the full article",
  };
}

export async function generateStaticParams() {
  return articles.map((a) => ({ id: String(a.id) }));
}

export default async function ArticlePage({ params }) {
  // params may be a Promise depending on runtime
  const resolvedParams = await params;
  const idParam = String(resolvedParams?.id ?? "");

  // find article (string and numeric safe)
  let article = articles.find((a) => String(a.id) === idParam) || null;
  if (!article) {
    const maybeNum = Number(idParam);
    if (!Number.isNaN(maybeNum)) {
      article = articles.find((a) => Number(a.id) === maybeNum) || null;
    }
  }

  if (!article) {
    // return 404 page
    notFound();
  }

  const fallback =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23999' font-size='24'%3EImage not available%3C/text%3E%3C/svg%3E";

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* main article (2 cols on large screens) */}
        <div className="lg:col-span-2">
          <h1 className="text-2xl md:text-3xl font-bold mb-4">{article.title}</h1>

          <div className="w-full h-[420px] mb-6 rounded overflow-hidden border">
            <ImageWithFallback
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover block relative"
              fallback={fallback}
            />
          </div>

          <article className="prose max-w-none">
            {Array.isArray(article.content) ? (
              article.content.map((para, i) => <p key={i}>{para}</p>)
            ) : (
              <p>{article.description}</p>
            )}
          </article>
        </div>

        {/* right sidebar (1 col on large screens) */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <RightSidebar articles={articles} currentId={article.id} limit={6} />
          </div>
        </div>
      </div>
    </main>
  );
}
