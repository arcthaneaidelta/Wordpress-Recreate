import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { DestinationsExplorer } from "@/components/destinations/DestinationsExplorer";
import { DESTINATIONS } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Destinations - Bangkok by the River",
  description:
    "Explore places along Bangkok’s Thonburi canals: Bang Luang Canal, Artist House, Wat Paknam Phasi Charoen, canal vendors, Wat Mai Yai Nui, and Wat Ko.",
};

export default function DestinationsPage() {
  return (
    <main className="bg-white pb-20">
      <section className="pt-[36px] pb-[28px]">
        <div className="site-container">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Destinations" },
            ]}
          />
          <h1 className="text-[32px] md:text-[36px] font-bold leading-[1.2] text-[#121212] m-0">
            Destinations
          </h1>
          <p className="mt-1.5 mb-0 text-[16px] font-medium leading-[1.35] text-[#4F5E71]">
            Select country or city to explore
          </p>
        </div>
      </section>

      <section>
        <div className="site-container">
          <DestinationsExplorer destinations={DESTINATIONS} />
        </div>
      </section>
    </main>
  );
}
