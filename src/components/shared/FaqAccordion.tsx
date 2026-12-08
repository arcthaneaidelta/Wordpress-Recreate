"use client";

import React, { useState } from "react";
import type { FaqItem } from "@/data/site-content";

export function FaqAccordion({
  items,
  defaultOpenIndex = 0,
  iconVariant = "plus",
}: {
  items: FaqItem[];
  defaultOpenIndex?: number | null;
  iconVariant?: "plus" | "chevron";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="w-full border border-[#E8EDF1] rounded-[8px] overflow-hidden divide-y divide-[#E8EDF1] bg-white">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className="w-full">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className={`w-full flex items-center justify-between text-left px-[20px] py-[18px] text-[18px] font-normal leading-[1.35] transition-colors cursor-pointer ${
                isOpen
                  ? "bg-[#F9F8F6] text-[#000000] font-medium"
                  : "bg-white text-[#666666] hover:bg-[#F9F8F6] hover:text-[#000000]"
              }`}
            >
              <span className="pr-4">{item.question}</span>
              <span className="flex-shrink-0 text-current">
                {iconVariant === "chevron" ? (
                  isOpen ? (
                    <svg width="12" height="7" viewBox="0 0 12 7" fill="none">
                      <path
                        d="M11 1L6 6L1 1"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg width="12" height="7" viewBox="0 0 12 7" fill="none">
                      <path
                        d="M1 6L6 1L11 6"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )
                ) : isOpen ? (
                  <svg className="w-[15px] h-[15px] fill-current" viewBox="0 0 448 512">
                    <path d="M416 208H32c-17.67 0-32 14.33-32 32v32c0 17.67 14.33 32 32 32h384c17.67 0 32-14.33 32-32v-32c0-17.67-14.33-32-32-32z" />
                  </svg>
                ) : (
                  <svg className="w-[15px] h-[15px] fill-current" viewBox="0 0 448 512">
                    <path d="M416 208H272V64c0-17.67-14.33-32-32-32h-32c-17.67 0-32 14.33-32 32v144H32c-17.67 0-32 14.33-32 32v32c0 17.67 14.33 32 32 32h144v144c0 17.67 14.33 32 32 32h32c17.67 0 32-14.33 32-32V304h144c17.67 0 32-14.33 32-32v-32c0-17.67-14.33-32-32-32z" />
                  </svg>
                )}
              </span>
            </button>
            {isOpen && (
              <div
                className="px-[20px] py-[18px] bg-white text-[#555555] faq-answer-content border-t border-[#F2F4F4]"
                dangerouslySetInnerHTML={{ __html: item.answerHtml }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
