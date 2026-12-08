"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type { DestinationItem } from "@/data/site-content";

export function DestinationsExplorer({
  destinations,
}: {
  destinations: DestinationItem[];
}) {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"ASC" | "DESC" | "popularity">("ASC");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? destinations.filter(
          (d) =>
            d.title.toLowerCase().includes(q) ||
            d.description.toLowerCase().includes(q)
        )
      : [...destinations];

    if (sortBy === "DESC") {
      list.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortBy === "popularity") {
      list.sort((a, b) => b.tourSlugs.length - a.tourSlugs.length);
    } else {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [destinations, query, sortBy]);

  return (
    <div className="w-full">
      {/* Search + Sort Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-5 border-b border-[#E8EDF1]">
        <div className="relative w-full sm:max-w-[340px]">
          <svg
            className="w-4 h-4 text-[#AAAFB6] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search country or city"
            aria-label="Search destinations"
            className="w-full h-[44px] pl-10 pr-4 rounded-[8px] border border-[#E8EDF1] bg-white text-[14px] font-medium text-[#121212] placeholder-[#AAAFB6] focus:outline-none focus:border-[#F5A31E]"
          />
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[15px] font-semibold text-[#121212]">Sort by</span>
          <select
            aria-label="Sort by"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "ASC" | "DESC" | "popularity")}
            className="h-[44px] px-3.5 pr-8 rounded-[8px] border border-[#E8EDF1] bg-white text-[14px] font-medium text-[#4F5E71] focus:outline-none focus:border-[#F5A31E] cursor-pointer"
          >
            <option value="ASC">Ascending</option>
            <option value="DESC">Descending</option>
            <option value="popularity">Popularity</option>
          </select>
        </div>
      </div>

      {/* Destinations Grid */}
      {filtered.length === 0 ? (
        <p className="text-[16px] text-[#4F5E71] py-8 text-center">
          No destinations matched your search.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((dest) => {
            const href = `/tour-destination/${dest.slug}`;
            return (
              <div key={dest.slug} className="group flex flex-col">
                <div className="relative w-full aspect-[3/4] rounded-[16px] overflow-hidden bg-[#F7F7F7]">
                  <Link href={href} className="block w-full h-full">
                    <img
                      src={dest.image}
                      alt={dest.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 block"
                    />
                  </Link>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 flex justify-center">
                    <Link
                      href={href}
                      className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-white/95 hover:bg-[#F5A31E] text-[#121212] hover:text-white text-[13px] font-semibold transition-colors shadow-sm"
                    >
                      See all tours and activities
                    </Link>
                  </div>
                </div>
                <div className="pt-3.5">
                  <h3 className="text-[20px] font-bold leading-[1.3] text-[#121212] m-0">
                    <Link href={href} className="hover:text-[#F5A31E] transition-colors">
                      {dest.title}
                    </Link>
                  </h3>
                  <p className="text-[14px] font-medium text-[#4F5E71] mt-1 mb-0">
                    {dest.tourSlugs.length}{" "}
                    {dest.tourSlugs.length === 1
                      ? "tour and activity"
                      : "tours and activities"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
