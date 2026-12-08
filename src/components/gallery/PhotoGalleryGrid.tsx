"use client";

import React, { useMemo, useState } from "react";
import type { GalleryPhoto } from "@/data/site-content";
import { LightboxModal, type LightboxImage } from "@/components/shared/LightboxModal";

type FilterKey = "all" | "our-boats" | "sights";

export function PhotoGalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (filter === "all") return photos;
    return photos.filter((p) => p.category === filter);
  }, [photos, filter]);

  const lightboxImages: LightboxImage[] = useMemo(
    () =>
      filteredPhotos.map((p) => ({
        src: p.fullSrc,
        alt: p.alt,
        title: p.title,
      })),
    [filteredPhotos]
  );

  const tabs: { key: FilterKey; label: string }[] = [
    { key: "all", label: "all" },
    { key: "our-boats", label: "our boats" },
    { key: "sights", label: "sights" },
  ];

  return (
    <div className="w-full">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
        {tabs.map((tab) => {
          const isActive = filter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setFilter(tab.key);
                setActiveIndex(null);
              }}
              className={`px-5 py-2 rounded-full text-[15px] font-semibold capitalize transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#F5A31E] text-white"
                  : "bg-[#F2F4F4] text-[#4F5E71] hover:bg-[#E8EDF1] hover:text-[#121212]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 4-column responsive photo grid matching 300x158 thumbs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredPhotos.map((photo, idx) => (
          <button
            key={`${photo.fullSrc}-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group relative block w-full aspect-[300/158] rounded-[10px] overflow-hidden bg-[#F7F7F7] focus:outline-none focus:ring-2 focus:ring-[#F5A31E] cursor-pointer text-left"
          >
            <img
              src={photo.thumbSrc}
              alt={photo.alt || photo.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 block"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-end p-3">
              <span className="text-white text-[13px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity line-clamp-1">
                {photo.alt || photo.title}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <LightboxModal
        images={lightboxImages}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </div>
  );
}
