import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TOURS, getArchiveTours, getTourBySlug } from "@/data/tours";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { TourCard } from "@/components/shared/TourCard";
import { TourGalleryHeader } from "@/components/tours/TourGalleryHeader";
import { TourBookingWidget } from "@/components/tours/TourBookingWidget";

export async function generateStaticParams() {
  return TOURS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) return { title: "Tour Not Found - Bangkok by the River" };
  return {
    title: tour.metaTitle,
    description: tour.metaDesc,
  };
}

export default async function SingleTourPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) notFound();

  const relatedTours = getArchiveTours()
    .filter((t) => t.slug !== tour.slug)
    .slice(0, 4);

  return (
    <div className="bg-white pb-20">
      {/* Top Anchor Navigation Bar (Overview / What To Expect / Map) */}
      <div className="sticky top-0 z-30 bg-white shadow-[0px_9px_16px_0px_rgba(0,0,0,0.08)] border-b border-[#E8EDF1]">
        <div className="site-container">
          <ul className="flex items-center justify-center gap-8 md:gap-16 py-3.5 m-0 p-0 list-none text-[15px] font-semibold">
            <li>
              <a
                href="#description"
                className="text-[#121212] hover:text-[#F5A31E] transition-colors"
              >
                Overview
              </a>
            </li>
            <li>
              <a
                href="#itinerary"
                className="text-[#121212] hover:text-[#F5A31E] transition-colors"
              >
                What To Expect
              </a>
            </li>
            <li>
              <a
                href="#map"
                className="text-[#121212] hover:text-[#F5A31E] transition-colors"
              >
                Map
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Breadcrumb & Title */}
      <div className="site-container mt-[36px] mb-[24px]">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Boat tours in Bangkok", href: "/boat-tours" },
            { label: tour.title },
          ]}
        />
        <h1 className="text-[28px] md:text-[32px] font-bold leading-[1.35] text-[#121212] m-0 mt-2">
          {tour.title}
        </h1>
      </div>

      {/* 3-Column Tour Image Gallery Header */}
      <div className="site-container">
        <TourGalleryHeader
          heroImages={tour.heroImages}
          gallery={tour.gallery}
          title={tour.title}
        />
      </div>

      {/* Main Two-Column Content + Booking Sidebar */}
      <div className="site-container" id="form-booking-tour">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Columns: Info Bar, Overview, What's Included, Additional Info, What To Expect, Map */}
          <div className="lg:col-span-8 space-y-8">
            {/* Info Pill Bar (#F2F4F4) */}
            <div className="bg-[#F2F4F4] rounded-[8px] p-[16px] flex flex-wrap items-center justify-between gap-4">
              {/* Duration */}
              <div className="flex items-center text-[15px] font-semibold text-[#121212]">
                <svg
                  className="w-[21px] h-[21px] mr-[11px] flex-shrink-0"
                  viewBox="0 0 25 25"
                  fill="#69A55D"
                >
                  <path d="M12.5 2A10.5 10.5 0 1 0 23 12.5 10.51 10.51 0 0 0 12.5 2zm0 20a9.5 9.5 0 1 1 9.5-9.5 9.51 9.51 0 0 1-9.5 9.5z" />
                  <path d="m16 13.13-3-1V6.5a.5.5 0 0 0-1 0v6a.49.49 0 0 0 .34.47l3.32 1.11a.41.41 0 0 0 .16 0 .5.5 0 0 0 .47-.35.49.49 0 0 0-.29-.6z" />
                </svg>
                <span>{tour.infoBar[0] || "Duration: 2 hours"}</span>
              </div>

              {/* Group size */}
              <div className="flex items-center text-[15px] font-semibold text-[#121212]">
                <svg
                  className="w-[21px] h-[21px] mr-[11px] flex-shrink-0"
                  viewBox="0 0 512 512"
                  fill="#69A55D"
                >
                  <path d="M437.76 195.421c14.561-14.261 23.04-33.742 23.04-54.621 0-42.346-34.45-76.8-76.8-76.8-13.992 0-27.758 3.846-39.825 11.125a8.54 8.54 0 0 0-2.9 11.717c2.433 4.038 7.683 5.325 11.717 2.9 9.408-5.675 20.125-8.675 31.008-8.675 32.933 0 59.733 26.796 59.733 59.733 0 20.283-10.158 38.979-27.208 50.037-14.317 9.392-32.467 12.1-49.042 7.379-4.483-1.292-9.25 1.325-10.55 5.858a8.538 8.538 0 0 0 5.867 10.55 77.026 77.026 0 0 0 21.2 2.975c13.418 0 26.388-3.66 37.903-10.27 43.806 15.873 73.03 57.232 73.03 104.137v42.667h-77.812c-6.044-56.996-41.902-106.872-94.205-130.555 16.644-16.946 26.95-40.138 26.95-65.711C349.867 106.108 307.758 64 256 64s-93.867 42.108-93.867 93.867c0 25.581 10.312 48.78 26.965 65.728-17.602 7.997-33.927 19.185-47.773 32.952-26.543 26.619-42.695 60.784-46.529 97.588H17.067v-42.667c0-29.55 11.542-57.412 32.467-78.425 11.519-11.446 25.543-20.178 40.643-25.666C101.694 213.96 114.625 217.6 128 217.6c7.167 0 14.3-1 21.2-2.975a8.54 8.54 0 0 0 5.867-10.55c-1.3-4.533-6.067-7.146-10.55-5.858-16.567 4.729-34.708 2.025-49.083-7.4-17.008-11.038-27.167-29.733-27.167-50.017 0-32.937 26.8-59.733 59.733-59.733 10.883 0 21.6 3 31.008 8.675a8.552 8.552 0 0 0 11.717-2.9c2.433-4.037 1.133-9.279-2.9-11.717C155.758 67.846 141.992 64 128 64c-42.35 0-76.8 34.454-76.8 76.8 0 20.863 8.465 40.329 22.984 54.577a129.985 129.985 0 0 0-36.717 25.59C13.308 245.233 0 277.371 0 311.467v51.2a8.53 8.53 0 0 0 8.533 8.533h85.333v68.267a8.53 8.53 0 0 0 8.533 8.533h307.2a8.53 8.53 0 0 0 8.533-8.533V371.2h85.333a8.53 8.53 0 0 0 8.533-8.533v-51.2c.002-50.455-29.32-95.339-74.238-116.046zM179.2 157.867c0-42.346 34.45-76.8 76.8-76.8 42.35 0 76.8 34.454 76.8 76.8s-34.45 76.8-76.8 76.8c-42.35 0-76.8-34.455-76.8-76.8zm221.867 273.066H110.933V371.2c0-38.692 15.083-75.129 42.45-102.579 14.417-14.34 31.895-25.463 50.634-32.659 14.895 9.947 32.767 15.771 51.983 15.771 19.248 0 37.151-5.841 52.06-15.818 55.778 21.431 93.007 75.205 93.007 135.285v59.733z" />
                </svg>
                <span>{tour.infoBar[1] || "Group size: Max. 8 people"}</span>
              </div>

              {/* Language */}
              <div className="flex items-center text-[15px] font-semibold text-[#121212]">
                <svg
                  className="w-[21px] h-[21px] mr-[11px] flex-shrink-0"
                  viewBox="0 0 100 100"
                  fill="#69A55D"
                >
                  <path d="M87.956 73.232A44.292 44.292 0 0 0 94.5 50.001V50a44.293 44.293 0 0 0-6.544-23.232l-.024-.039a44.502 44.502 0 0 0-75.864 0l-.024.039a44.513 44.513 0 0 0 0 46.464l.025.04a44.502 44.502 0 0 0 75.863-.001ZM55.688 86.873a10.814 10.814 0 0 1-2.89 1.996 6.521 6.521 0 0 1-5.597 0 13.621 13.621 0 0 1-5.048-4.442 39.775 39.775 0 0 1-5.747-12.471q6.79-.418 13.594-.426 6.801 0 13.595.426a50.198 50.198 0 0 1-2.438 6.712 25.803 25.803 0 0 1-5.469 8.205ZM10.587 52.5h17.949a88.305 88.305 0 0 0 1.623 14.914q-7.36.648-14.682 1.78a39.23 39.23 0 0 1-4.89-16.694Zm4.89-21.693q7.319 1.134 14.687 1.78A88.15 88.15 0 0 0 28.538 47.5H10.587a39.23 39.23 0 0 1 4.89-16.693Zm28.835-17.68a10.811 10.811 0 0 1 2.89-1.996 6.521 6.521 0 0 1 5.597 0 13.621 13.621 0 0 1 5.048 4.442 39.775 39.775 0 0 1 5.747 12.471q-6.79.418-13.594.426-6.801 0-13.595-.426a50.19 50.19 0 0 1 2.438-6.712 25.803 25.803 0 0 1 5.469-8.205ZM89.413 47.5H71.464a88.312 88.312 0 0 0-1.623-14.914q7.36-.648 14.682-1.78a39.23 39.23 0 0 1 4.89 16.694ZM35.188 67.025a82.696 82.696 0 0 1-1.65-14.525h32.925a82.678 82.678 0 0 1-1.647 14.526q-7.4-.486-14.816-.496-7.41 0-14.812.495Zm29.624-34.05a82.702 82.702 0 0 1 1.65 14.525H33.538a82.68 82.68 0 0 1 1.647-14.526q7.4.486 14.816.496 7.41 0 14.812-.496Zm6.65 19.525h17.951a39.23 39.23 0 0 1-4.89 16.693q-7.32-1.134-14.687-1.78A88.146 88.146 0 0 0 71.462 52.5Z" />
                </svg>
                <span>{tour.infoBar[2] || "Language: English"}</span>
              </div>
            </div>

            {/* Overview Section */}
            <section id="description" className="scroll-mt-20">
              <h4 className="text-[24px] font-bold text-[#121212] m-0 mb-4">Overview</h4>
              <div
                className="tour-rich-content"
                dangerouslySetInnerHTML={{ __html: tour.overviewHtml }}
              />
            </section>

            {/* What To Expect Section */}
            <section id="itinerary" className="scroll-mt-20 pt-4">
              <h4 className="text-[24px] font-bold text-[#121212] m-0 mb-4">What To Expect</h4>
              {tour.itineraryHtml ? (
                <div
                  className="tour-rich-content"
                  dangerouslySetInnerHTML={{ __html: tour.itineraryHtml }}
                />
              ) : (
                <div className="bg-[#F7F7F7] rounded-[12px] p-6 text-[16px] text-[#4F5E71] leading-[1.6]">
                  <p className="m-0">
                    Meet our team at MRT Bang Phai Station (BL33), Exit 1, 15 minutes before
                    departure. Walk 200 meters together to our private pier and board your chosen
                    traditional Thai flatboat or longtail boat to explore the peaceful Thonburi
                    canals and scheduled stops at a relaxed pace.
                  </p>
                </div>
              )}
            </section>

            {/* Meeting Point Map Section (#map target for top navigation) */}
            <section id="map" className="scroll-mt-20 pt-4">
              <h4 className="text-[24px] font-bold text-[#121212] m-0 mb-3">Meeting Point</h4>
              <p className="text-[15px] text-[#4F5E71] m-0 mb-4">
                Metro MRT Bang Phai (BL33), Exit 1 (Elevator) — Phetkasem 19/1, Phasi Charoen,
                Bangkok
              </p>
              <div className="rounded-[16px] overflow-hidden border border-[#E8EDF1] bg-[#F7F7F7]">
                <img
                  src="/images/uploads/2026/11/MEETING-POINT-MRT-Bang-Phai-600x600.jpg"
                  alt="Meeting Point MRT Bang Phai"
                  className="w-full max-h-[420px] object-cover block"
                />
                <div className="p-4 bg-white flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[14px] font-medium text-[#4F5E71]">
                    ใต้สถานีรถไฟฟ้าเอ็มอาร์ที บางไผ่, ทางออก 1 (ลิฟท์)
                  </span>
                  <a
                    href="https://maps.app.goo.gl/5yxoLbHgEbPBBZZv5?g_st=il"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] font-semibold text-[#F5A31E] hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </section>
          </div>

          {/* Right 4 Columns: Sticky Booking / Inquiry Widget */}
          <div className="lg:col-span-4">
            <TourBookingWidget tour={tour} />
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Availability Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E8EDF1] px-4 py-3 flex items-center justify-between shadow-lg">
        <div>
          <span className="text-[13px] text-[#4F5E71] mr-1">From</span>
          {tour.regularPrice && (
            <del className="text-[14px] text-[#AAAFB6] mr-1">฿{tour.regularPrice}</del>
          )}
          <span className="text-[20px] font-bold text-[#121212]">฿{tour.salePrice}</span>
        </div>
        <a
          href="#form-booking-tour"
          className="bg-[#F5A31E] text-white text-[14px] font-semibold px-5 py-2.5 rounded-full"
        >
          Check availability
        </a>
      </div>

      {/* Similar Experiences */}
      <section className="site-container mt-[90px]">
        <h2 className="text-[28px] md:text-[32px] font-bold text-[#121212] m-0 mb-6">
          Similar experiences
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[24px] items-stretch">
          {relatedTours.map((rt) => (
            <TourCard key={rt.slug} tour={rt} />
          ))}
        </div>
      </section>
    </div>
  );
}
