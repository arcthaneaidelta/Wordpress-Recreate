"use client";

import React, { useState } from "react";
import { HOME_HIGHLIGHTS_GALLERY } from "@/data/site-content";
import { LightboxModal } from "@/components/shared/LightboxModal";

export function HighlightsGallery() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const lightboxImages = HOME_HIGHLIGHTS_GALLERY.map((g) => ({
    src: g.full,
    alt: g.alt,
    title: g.title,
  }));

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-5 mt-5">
        {HOME_HIGHLIGHTS_GALLERY.map((img, index) => (
          <button
            key={img.full}
            type="button"
            onClick={() => setLightboxIdx(index)}
            className="group relative block w-full overflow-hidden rounded-[10px] aspect-[300/158] bg-[#F2F4F4] p-0 border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#F5A31E]"
          >
            <img
              src={img.thumb}
              alt={img.alt || `Bangkok canal boat tour highlight ${index + 1}`}
              className="w-full h-full object-cover block rounded-[10px] transition-transform duration-300 group-hover:scale-[1.04]"
            />
          </button>
        ))}
      </div>

      <LightboxModal
        images={lightboxImages}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </>
  );
}
