// src/components/EntertainmentSection.jsx
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import articles from "../data/articles.json";

export default function EntertainmentSection({ limit = 4 }) {
  const cards = articles.slice(0, limit);

  return (
    <section className="w-full mx-auto px-4 sm:px-6 lg:px-1 py-8">
      {/* add items-stretch so cards match height across the row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {cards.map((card, idx) => {
          const shortItems = [
            articles[(idx * 3 + 1) % articles.length],
            articles[(idx * 3 + 2) % articles.length],
            articles[(idx * 3 + 3) % articles.length],
            articles[(idx * 3 + 4) % articles.length],
          ];

          return (
            /* make each card stretch to full height */
            <article
              key={card.id}
              className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden h-full"
            >
              {/* inner grid stretches too */}
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_330px] h-full">
                {/* LEFT: IMAGE */}
                <Link href={`/news/${card.id}`} className="group block relative">
                  <div className="relative w-full aspect-16/10 lg:aspect-auto lg:h-full overflow-hidden bg-slate-200">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />

                    {/* OVERLAY: absolute on all sizes (visible on mobile + desktop) */}
                    <div className="absolute left-4 right-4 bottom-4 bg-linear-to-t from-black/80 to-black/30 text-white p-3 md:p-4 rounded-lg shadow-lg max-w-[85%] lg:max-w-[70%]">
                      <h3 className="text-base md:text-lg font-semibold leading-tight">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-xs md:text-sm text-slate-200 line-clamp-3">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </Link>

                {/* RIGHT: Short news cards */}
                <div className="p-4 bg-slate-50">
                  <div className="flex flex-col gap-3 h-full">
                    {shortItems.map((s) => (
                      <Link key={s.id} href={`/news/${s.id}`} className="block">
                        <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg p-3 hover:shadow-md transition-shadow">
                          <div className="relative w-14 h-10 overflow-hidden rounded-md bg-slate-100 shrink-0">
                            <Image
                              src={s.image}
                              alt={s.title}
                              fill
                              style={{ objectFit: "cover" }}
                            />
                          </div>

                          <div className="flex-1">
                            <p className="text-sm font-medium text-slate-900 leading-tight">
                              {s.title.length > 60 ? s.title.slice(0, 60) + "..." : s.title}
                            </p>
                            <p className="text-xs text-slate-500 mt-1">Short News</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
