"use client";

import React, { useState } from "react";
import { GOOGLE_REVIEWS } from "@/data/site-content";

export function GoogleReviewsWidget() {
  const [startIndex, setStartIndex] = useState(0);
  const [expandedMap, setExpandedMap] = useState<Record<number, boolean>>({});

  const total = GOOGLE_REVIEWS.length;

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  // Show 3 cards on desktop, 2 on tablet, 1 on mobile using responsive slice/visibility
  const visibleReviews = [
    { item: GOOGLE_REVIEWS[startIndex % total], realIdx: startIndex % total },
    { item: GOOGLE_REVIEWS[(startIndex + 1) % total], realIdx: (startIndex + 1) % total },
    { item: GOOGLE_REVIEWS[(startIndex + 2) % total], realIdx: (startIndex + 2) % total },
  ];

  return (
    <div className="font-poppins w-full">
      <div className="flex flex-col lg:flex-row items-center gap-6">
        {/* Left 25% Google Summary Block */}
        <div className="w-full lg:w-[23%] flex flex-col items-center text-center py-4 flex-shrink-0">
          <strong className="text-[22px] font-bold tracking-wide text-[#000000] leading-[1.3] mb-1.5">
            EXCELLENT
          </strong>

          {/* 5 large Google stars */}
          <div className="flex items-center justify-center gap-[2px] mb-1.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <img
                key={n}
                src="/images/trustindex/platform/Google/star/f.svg"
                alt={`Google star ${n}`}
                width={30}
                height={30}
                className="w-[30px] h-[30px]"
              />
            ))}
          </div>

          <div className="text-[14px] text-[#000000] mb-2">
            Based on <strong className="font-semibold">129 reviews</strong>
          </div>

          <img
            src="/images/trustindex/platform/Google/logo.svg"
            alt="Google"
            width={110}
            height={32}
            className="w-[110px] h-[32px] object-contain"
          />
        </div>

        {/* Right 75% Review Cards Slider */}
        <div className="w-full lg:w-[77%] relative">
          {/* Prev Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous review"
            className="absolute -left-3 md:-left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-[#E5E5E5] shadow-sm hover:border-[#F5A31E] flex items-center justify-center text-[#555555] cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Cards row */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 px-4">
            {visibleReviews.map(({ item, realIdx }, idx) => {
              const isExpanded = !!expandedMap[realIdx];
              const isLong = item.text.length > 165;
              const visibilityClass =
                idx === 1 ? "hidden md:block" : idx === 2 ? "hidden xl:block" : "block";

              return (
                <div
                  key={`${realIdx}-${idx}`}
                  className={`${visibilityClass} bg-[#F4F4F4] border border-[#F4F4F4] rounded-[12px] p-[20px] flex flex-col transition-transform duration-200 hover:-translate-y-0.5`}
                >
                  {/* Card Header */}
                  <div className="flex items-center justify-between gap-3 relative">
                    <div className="flex items-center min-w-0">
                      <img
                        src={item.avatar}
                        alt={`${item.name} profile picture`}
                        width={40}
                        height={40}
                        referrerPolicy="no-referrer"
                        className="w-[40px] h-[40px] rounded-full object-cover mr-[14px] flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-[15px] font-semibold text-[#000000] truncate">
                          {item.name}
                        </div>
                      </div>
                    </div>

                    <img
                      src="/images/trustindex/platform/Google/icon.svg"
                      alt="Google"
                      width={20}
                      height={20}
                      className="w-[20px] h-[20px] flex-shrink-0"
                    />
                  </div>

                  {/* 5 Stars + Verified Badge */}
                  <div className="flex items-center gap-[2px] my-[11px]">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <img
                        key={n}
                        src="/images/trustindex/platform/Google/star/f.svg"
                        alt=""
                        width={17}
                        height={17}
                        className="w-[17px] h-[17px]"
                      />
                    ))}
                    <span
                      title="Trustindex verifies that the original source of the review is Google."
                      className="ml-1.5 inline-flex items-center justify-center w-[15px] h-[15px] rounded-full bg-[#1976D2] text-white"
                    >
                      <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                  </div>

                  {/* Review Text */}
                  <div
                    className={`text-[14px] font-normal leading-[1.45] text-[#000000] whitespace-pre-line ${
                      !isExpanded ? "line-clamp-4 min-h-[81px]" : ""
                    }`}
                  >
                    {item.text}
                  </div>

                  {/* Read more / Hide */}
                  <div className="pt-[8px] mt-auto">
                    {isLong ? (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedMap((prev) => ({
                            ...prev,
                            [realIdx]: !isExpanded,
                          }))
                        }
                        className="text-[13.5px] font-normal text-black/50 hover:text-black hover:underline bg-transparent border-0 p-0 cursor-pointer"
                      >
                        {isExpanded ? "Hide" : "Read more"}
                      </button>
                    ) : (
                      <span className="inline-block h-[20px]" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next review"
            className="absolute -right-3 md:-right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-[#E5E5E5] shadow-sm hover:border-[#F5A31E] flex items-center justify-center text-[#555555] cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
