"use client";

import React, { useState } from "react";

export function BlogShareWidget({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/${slug}`
      : `https://www.bangkokbytheriver.com/${slug}/`;

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E8EDF1] bg-white hover:bg-[#F7F7F7] text-[14px] font-semibold text-[#121212] transition-colors cursor-pointer"
      >
        <svg className="w-3.5 h-3.5 fill-current text-[#4F5E71]" viewBox="0 0 448 512">
          <path d="M352 320c-22.608 0-43.387 7.819-59.79 20.895l-102.486-64.054a96.551 96.551 0 0 0 0-41.683l102.486-64.054C308.613 184.181 329.392 192 352 192c53.019 0 96-42.981 96-96S405.019 0 352 0s-96 42.981-96 96c0 7.158.79 14.13 2.276 20.841L155.79 180.895C139.387 167.819 118.608 160 96 160c-53.019 0-96 42.981-96 96s42.981 96 96 96c22.608 0 43.387-7.819 59.79-20.895l102.486 64.054A96.301 96.301 0 0 0 256 416c0 53.019 42.981 96 96 96s96-42.981 96-96-42.981-96-96-96z" />
        </svg>
        <span>Share</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-[290px] rounded-[14px] bg-white border border-[#E8EDF1] shadow-lg p-4 z-30">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-[16px] font-bold text-[#121212] m-0">Share</h4>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close share menu"
              className="text-[#AAAFB6] hover:text-[#121212] cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2 mb-4 text-center">
            <a
              href={`https://www.facebook.com/sharer.php?u=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#F7F7F7] text-[11px] font-medium text-[#4F5E71]"
            >
              <span className="w-8 h-8 rounded-full bg-[#F2F4F4] flex items-center justify-center font-bold text-[#121212]">
                f
              </span>
              <span>Facebook</span>
            </a>
            <a
              href={`https://twitter.com/share?url=${encodedUrl}&text=${encodedTitle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#F7F7F7] text-[11px] font-medium text-[#4F5E71]"
            >
              <span className="w-8 h-8 rounded-full bg-[#F2F4F4] flex items-center justify-center font-bold text-[#121212]">
                X
              </span>
              <span>Twitter</span>
            </a>
            <a
              href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#F7F7F7] text-[11px] font-medium text-[#4F5E71]"
            >
              <span className="w-8 h-8 rounded-full bg-[#F2F4F4] flex items-center justify-center font-bold text-[#121212]">
                in
              </span>
              <span>LinkedIn</span>
            </a>
            <a
              href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#F7F7F7] text-[11px] font-medium text-[#4F5E71]"
            >
              <span className="w-8 h-8 rounded-full bg-[#F2F4F4] flex items-center justify-center font-bold text-[#121212]">
                W
              </span>
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="flex-1 h-[36px] px-2.5 rounded-lg border border-[#E8EDF1] bg-[#F7F7F7] text-[12px] text-[#4F5E71]"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="h-[36px] px-3 rounded-lg bg-[#F5A31E] hover:bg-[#ed9d1c] text-white text-[12px] font-semibold cursor-pointer"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
