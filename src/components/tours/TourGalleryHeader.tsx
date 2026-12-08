"use client";

import React, { useState } from "react";
import { LightboxModal } from "@/components/shared/LightboxModal";

export function TourGalleryHeader({
  heroImages,
  gallery,
  title,
}: {
  heroImages: { src: string; alt: string }[];
  gallery: string[];
  title: string;
}) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const allPhotos = (gallery.length > 0 ? gallery : heroImages.map((h) => h.src)).map(
    (src, i) => ({
      src,
      alt: heroImages[i]?.alt || `${title} photo ${i + 1}`,
    })
  );

  const displayThree = heroImages.slice(0, 3);

  return (
    <>
      <div className="relative mb-[35px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[15px] md:gap-[24px]">
          {displayThree.map((img, idx) => (
            <button
              key={`${img.src}-${idx}`}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className={`group relative block w-full aspect-[3/2] rounded-[16px] overflow-hidden bg-[#F2F4F4] p-0 border-0 cursor-pointer ${
                idx > 0 ? "hidden md:block" : "block"
              }`}
            >
              <img
                src={img.src}
                alt={img.alt || title}
                className="w-full h-full object-cover block rounded-[16px] transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>

        {/* Bottom-right Gallery Button matching .more-photos-button */}
        <button
          type="button"
          onClick={() => setLightboxIdx(0)}
          className="absolute right-4 bottom-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-[#F5A31E] text-[#1E1E1E] hover:text-white text-[14px] font-semibold shadow-md transition-colors cursor-pointer border-0"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M19.125 4.125H4.875C4.46079 4.125 4.125 4.46079 4.125 4.875V19.125C4.125 19.5392 4.46079 19.875 4.875 19.875H19.125C19.5392 19.875 19.875 19.5392 19.875 19.125V4.875C19.875 4.46079 19.5392 4.125 19.125 4.125Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 4.125V19.875"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M19.875 12H4.125"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Gallery ({allPhotos.length})</span>
        </button>
      </div>

      <LightboxModal
        images={allPhotos}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </>
  );
}
