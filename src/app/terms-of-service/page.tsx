import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { TERMS_OF_SERVICE_HTML } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Terms of service - Bangkok by the River",
  description:
    "Terms of Service, booking, and cancellation policies for Bangkok by the River Tours.",
};

export default function TermsOfServicePage() {
  return (
    <main className="bg-white pb-20">
      <section className="pt-[36px] pb-[24px]">
        <div className="site-container max-w-[980px]">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Terms of service" },
            ]}
          />
          <h1 className="text-[34px] md:text-[40px] font-bold leading-[1.2] text-[#121212] m-0">
            Terms of service
          </h1>
        </div>
      </section>

      <section>
        <div className="site-container max-w-[980px]">
          <div
            className="article-rich-content"
            dangerouslySetInnerHTML={{ __html: TERMS_OF_SERVICE_HTML }}
          />
        </div>
      </section>
    </main>
  );
}
