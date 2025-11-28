'use client';
import React from "react";
import Image from "next/image";
import Link from 'next/link';
import articles from "../data/articles.json";

export default function Newscard() {
  return (
    <section className="w-full p-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {articles.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-lg overflow-hidden shadow-md flex flex-col"
            aria-labelledby={`card-title-${item.id}`}
          >
            <div className="h-48 w-full overflow-hidden">
              <Link className="block w-full h-full relative" href={`/news/${item.id}`}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
              </Link>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <h3 id={`card-title-${item.id}`} className="text-lg font-semibold mb-2 leading-tight">
                <Link className="hover:underline" href={`/news/${item.id}`}>
                    {item.title}
                </Link>
              </h3>

              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {item.description}
              </p>

              <div className="mt-auto">
                <Link className="text-sm text-blue-600 font-medium" href={`/news/${item.id}`}>
                  Read More
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
