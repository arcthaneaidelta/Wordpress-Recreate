import React from "react";
import Link from "next/link";
import type { TourData } from "@/data/tours";

export function TourCard({ tour }: { tour: TourData }) {
  const href = `/tours/${tour.slug}`;

  return (
    <article className="h-full flex flex-col bg-white border-[1.5px] border-[#E8E8E8] rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.09)] overflow-hidden transition-shadow duration-200 hover:shadow-[0px_6px_18px_0px_rgba(0,0,0,0.10)]">
      {/* Top 1:1 Image */}
      <Link href={href} className="block w-full aspect-square overflow-hidden bg-[#F7F7F7]">
        <img
          src={tour.cardImg}
          alt={tour.cardAlt || tour.title}
          width={300}
          height={300}
          className="w-full h-full object-cover block rounded-t-[15px] transition-transform duration-300 hover:scale-[1.03]"
        />
      </Link>

      {/* Content */}
      <div className="px-[16px] pt-[16px] flex flex-col flex-1">
        {/* Title - Poppins 20px 700, min-height 84px */}
        <h4 className="font-poppins text-[20px] font-bold leading-[1.4] text-[#121212] m-0 mb-[8px] min-h-[84px] line-clamp-3">
          <Link href={href} className="text-[#121212] hover:text-[#F5A31E] transition-colors">
            {tour.title}
          </Link>
        </h4>

        {/* Short description - 14px 600 #4F5E70 */}
        <p className="text-[14px] font-semibold leading-[1.35] text-[#4F5E70] m-0 mb-2">
          {tour.shortDesc}
        </p>

        {/* Bottom Price & Group row pinned to bottom */}
        <div className="mt-auto pt-[16px] mb-[16px] mt-[16px] border-t border-[#E8E8E8] flex items-end justify-between gap-2">
          <div className="flex flex-col">
            {tour.regularPrice && (
              <span className="text-[14px] font-bold leading-[1.4] text-[#AAAFB6] line-through">
                ฿{tour.regularPrice}
              </span>
            )}
            <div className="text-[14px] font-medium leading-[1.4] text-[#4F5E71]">
              From
              <span className="ml-[4px] text-[16px] font-bold text-[#121212]">
                ฿{tour.salePrice}
              </span>
              <span className="text-[15px] font-bold text-[#121212]"> / Group</span>
            </div>
          </div>

          <div className="pb-[2px] flex-shrink-0">
            <span className="text-[13px] font-medium leading-[1.4] text-[#121212]">
              {tour.maxPeople}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
