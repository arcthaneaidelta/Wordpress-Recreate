import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { PRIVACY_POLICY_HTML } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Privacy Policy - Bangkok by the River",
  description:
    "Privacy Policy for Bangkok by the River Tours outlining how we collect, use, and safeguard your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-white pb-20">
      <section className="pt-[36px] pb-[24px]">
        <div className="site-container max-w-[980px]">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Privacy Policy" },
            ]}
          />
          <h1 className="text-[34px] md:text-[40px] font-bold leading-[1.2] text-[#121212] m-0">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section>
        <div className="site-container max-w-[980px]">
          <div
            className="article-rich-content"
            dangerouslySetInnerHTML={{ __html: PRIVACY_POLICY_HTML }}
          />
        </div>
      </section>
    </main>
  );
}
