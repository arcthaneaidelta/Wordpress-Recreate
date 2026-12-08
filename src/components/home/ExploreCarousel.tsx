"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { DESTINATIONS } from "@/data/site-content";

export function ExploreCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);

  const scrollByCards = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 30
      : 320;
    el.scrollBy({ left: dir * cardWidth, behavior: "smooth" });
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setActiveDot(0);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    setActiveDot(Math.round(ratio * (DESTINATIONS.length - 1)));
  };

  return (
    <div className="relative">
      {/* Header + Desktop Top-Right Circular Nav Buttons */}
      <div className="flex items-center justify-between mb-[26px]">
        <h3 className="text-[32px] font-bold leading-[1.3] text-[#121212] m-0">
          What you will explore
        </h3>

        <div className="hidden md:flex items-center gap-[8px]">
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            aria-label="Previous destination"
            className="w-[48px] h-[48px] rounded-full bg-[#F2F4F4] hover:bg-[#F5A31E] text-[#4F5E71] hover:text-white flex items-center justify-center transition-colors cursor-pointer border-0"
          >
            <svg width="28" height="28" viewBox="0 0 32 33" fill="none">
              <path
                d="M20 26.14L10 16.14L20 6.14001"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollByCards(1)}
            aria-label="Next destination"
            className="w-[48px] h-[48px] rounded-full bg-[#F2F4F4] hover:bg-[#F5A31E] text-[#4F5E71] hover:text-white flex items-center justify-center transition-colors cursor-pointer border-0"
          >
            <svg width="28" height="28" viewBox="0 0 32 33" fill="none">
              <path
                d="M12 6.14001L22 16.14L12 26.14"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Horizontal Scrollable Track (4 visible on desktop, 3 on tablet, 1 on mobile) */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex gap-[15px] md:gap-[30px] overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {DESTINATIONS.map((dest) => (
          <div
            key={dest.slug}
            className="snap-start flex-shrink-0 w-[88%] sm:w-[calc(50%-12px)] md:w-[calc(33.333%-20px)] lg:w-[calc(25%-22.5px)]"
          >
            <Link
              href={`/tour-destination/${dest.slug}`}
              className="group relative block w-full aspect-[3/4] rounded-[16px] overflow-hidden bg-[#1E1E1E]"
            >
              <img
                src={dest.image}
                alt={dest.title}
                width={300}
                height={400}
                className="w-full h-full object-cover block transition-transform duration-500 group-hover:scale-[1.04]"
              />

              {/* Dark gradient overlay matching linear-gradient(180deg, #00000008 0%, #000000 100%) */}
              <div
                className="absolute inset-0 rounded-[16px] opacity-65 group-hover:opacity-95 transition-opacity duration-300"
                style={{
                  backgroundImage: "linear-gradient(180deg, rgba(0,0,0,0.03) 0%, #000000 100%)",
                }}
              />

              {/* Bottom Title + Hover Description */}
              <div className="absolute inset-x-0 bottom-[24px] px-[24px] text-left">
                <h3 className="text-[28px] xl:text-[32px] font-bold leading-[1.3] text-white group-hover:text-[#F5A31E] transition-colors m-0">
                  {dest.title}
                </h3>
                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-300">
                  <div className="overflow-hidden">
                    <p className="text-[14px] font-medium leading-[1.4] text-white/90 mt-2 mb-0">
                      {dest.description}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* Mobile Pagination Bullets */}
      <div className="flex md:hidden items-center justify-center gap-2 mt-4">
        {DESTINATIONS.map((d, idx) => (
          <button
            key={d.slug}
            type="button"
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => {
              const el = trackRef.current;
              if (!el || !el.children[idx]) return;
              (el.children[idx] as HTMLElement).scrollIntoView({
                behavior: "smooth",
                inline: "start",
                block: "nearest",
              });
              setActiveDot(idx);
            }}
            className={`w-[11px] h-[11px] rounded-full border-0 p-0 cursor-pointer transition-colors ${
              activeDot === idx ? "bg-[#F5A31E]" : "bg-[#AAAFB6]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
