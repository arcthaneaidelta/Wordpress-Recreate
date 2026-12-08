import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { BlogPostCard } from "@/components/blog/BlogPostCard";
import { TourCard } from "@/components/shared/TourCard";
import { BLOG_POSTS } from "@/data/site-content";
import { getHomepageTours } from "@/data/tours";

export const metadata: Metadata = {
  title: "bangkok Archives - Bangkok by the River",
  description:
    "Articles and guides about Bangkok canals, long-tail boat tours, and places to watch the sunset in Bangkok.",
};

export default function CategoryBangkokPage() {
  const featuredTours = getHomepageTours();

  return (
    <main className="bg-white pb-20">
      <section className="pt-[36px] pb-[28px]">
        <div className="site-container">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "bangkok" },
            ]}
          />
          <h1 className="text-[36px] md:text-[40px] font-bold leading-[1.2] text-[#121212] m-0 capitalize">
            bangkok
          </h1>
        </div>
      </section>

      <section className="pb-16">
        <div className="site-container">
          <div className="pb-4 mb-8 border-b border-[#E8EDF1]">
            <span className="text-[15px] font-medium text-[#4F5E71]">
              Showing 1 - {BLOG_POSTS.length} of {BLOG_POSTS.length} results
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
              <BlogPostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="pt-4">
        <div className="site-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
            {featuredTours.map((tour) => (
              <TourCard key={tour.slug} tour={tour} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
