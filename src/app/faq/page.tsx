import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { FAQ_PAGE_ITEMS } from "@/data/site-content";

export const metadata: Metadata = {
  title: "FAQ - Bangkok by the River",
  description:
    "Frequently asked questions about our private Bangkok canal boat tours, meeting point at MRT Bang Phai, booking, weather, payments, and child safety.",
};

export default function FaqPage() {
  return (
    <main className="bg-white pb-20">
      {/* Header */}
      <section className="pt-[36px] pb-[28px]">
        <div className="site-container">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "FAQ" },
            ]}
          />
          <h1 className="text-[32px] md:text-[36px] font-bold leading-[1.25] text-[#121212] m-0">
            Frequently Asked Questions
          </h1>
          <p className="mt-2 mb-0 text-[16px] font-medium leading-[1.45] text-[#4F5E71] max-w-[820px]">
            Here are some of our frequently asked questions. If you have any additional inquiries,
            please contact us and we&apos;re happy to assist.
          </p>
        </div>
      </section>

      {/* 15 FAQ Accordion Items */}
      <section>
        <div className="site-container">
          <FaqAccordion items={FAQ_PAGE_ITEMS} defaultOpenIndex={null} iconVariant="plus" />
        </div>
      </section>
    </main>
  );
}
