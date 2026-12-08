import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { ToursArchiveGrid } from "@/components/tours/ToursArchiveGrid";
import { DESTINATIONS, BOAT_TOURS_FAQS } from "@/data/site-content";
import { getArchiveTours, TOURS } from "@/data/tours";

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = DESTINATIONS.find((d) => d.slug === slug);
  if (!dest) {
    return { title: "Destination - Bangkok by the River" };
  }
  return {
    title: `${dest.title} - Bangkok by the River`,
    description: dest.description,
  };
}

export default async function TourDestinationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = DESTINATIONS.find((d) => d.slug === slug);
  if (!dest) notFound();

  const matchingTours = TOURS.filter((t) => dest.tourSlugs.includes(t.slug));
  const toursToShow = matchingTours.length > 0 ? matchingTours : getArchiveTours();

  return (
    <main className="bg-white pb-16">
      {/* Header */}
      <section className="pt-[36px] pb-[28px]">
        <div className="site-container">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Boat tours in Bangkok", href: "/boat-tours" },
              { label: dest.title },
            ]}
          />
          <h1 className="text-[34px] md:text-[40px] font-bold leading-[1.2] text-[#121212] m-0">
            {dest.title}
          </h1>
          <p className="mt-2 mb-0 text-[16px] font-medium leading-[1.45] text-[#4F5E71] max-w-[780px]">
            {dest.description}
          </p>
        </div>
      </section>

      {/* Tours + FAQ */}
      <section>
        <div className="site-container space-y-[48px]">
          <ToursArchiveGrid tours={toursToShow} />

          <div className="pt-4">
            <h2 className="text-[28px] md:text-[32px] font-bold leading-[1.3] text-[#121212] mt-0 mb-6">
              Frequently Asked Questions
            </h2>
            <FaqAccordion
              items={BOAT_TOURS_FAQS}
              defaultOpenIndex={0}
              iconVariant="chevron"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
