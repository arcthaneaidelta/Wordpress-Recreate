"use client";

import React, { useMemo, useState } from "react";
import type { TourData } from "@/data/tours";
import { TourCard } from "@/components/shared/TourCard";

export function ToursArchiveGrid({
  tours,
  resultCountLabel,
}: {
  tours: TourData[];
  resultCountLabel?: string;
}) {
  const [sortBy, setSortBy] = useState<string>("menu_order");

  const sortedTours = useMemo(() => {
    const copy = [...tours];
    switch (sortBy) {
      case "price":
        return copy.sort((a, b) => a.salePrice - b.salePrice);
      case "price-desc":
        return copy.sort((a, b) => b.salePrice - a.salePrice);
      case "date":
        return copy.sort((a, b) => b.order - a.order);
      case "popularity":
      case "rating":
      case "menu_order":
      default:
        return copy.sort((a, b) => a.order - b.order);
    }
  }, [tours, sortBy]);

  const countText =
    resultCountLabel ??
    (tours.length === 1
      ? "Showing the single result"
      : `Showing all ${tours.length} results`);

  return (
    <div className="w-full">
      {/* Topbar: result count + Sort By */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 pb-4 border-b border-[#E8EDF1]">
        <p className="text-[16px] font-medium text-[#4F5E71] m-0">{countText}</p>
        <div className="flex items-center gap-3">
          <span className="text-[15px] font-semibold text-[#121212] whitespace-nowrap">
            Sort By
          </span>
          <select
            aria-label="Sort By"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="h-[42px] px-3.5 pr-8 rounded-[8px] border border-[#E8EDF1] bg-white text-[14px] font-medium text-[#4F5E71] focus:outline-none focus:border-[#F5A31E] cursor-pointer"
          >
            <option value="menu_order">Default sorting</option>
            <option value="popularity">Sort by popularity</option>
            <option value="rating">Sort by average rating</option>
            <option value="date">Sort by newness</option>
            <option value="price">Sort by price: low to high</option>
            <option value="price-desc">Sort by price: high to low</option>
          </select>
        </div>
      </div>

      {/* 4-column responsive tour cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
        {sortedTours.map((tour) => (
          <TourCard key={tour.slug} tour={tour} />
        ))}
      </div>
    </div>
  );
}
