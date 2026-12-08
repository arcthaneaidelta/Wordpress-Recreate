import React from "react";
import Link from "next/link";
import { getHomepageTours } from "@/data/tours";
import { HOME_FAQS, HOME_SEO_HTML } from "@/data/site-content";
import { ServiceFeatures } from "@/components/home/ServiceFeatures";
import { TourCard } from "@/components/shared/TourCard";
import { GoogleReviewsWidget } from "@/components/home/GoogleReviewsWidget";
import { HighlightsGallery } from "@/components/home/HighlightsGallery";
import { ExploreCarousel } from "@/components/home/ExploreCarousel";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { ContactInfoBlocks } from "@/components/shared/ContactInfoBlocks";
import { ContactFormSection } from "@/components/shared/ContactFormSection";

export default function HomePage() {
  const homepageTours = getHomepageTours();

  return (
    <div className="bg-white">
      {/* SECTION 02 — HERO BANNER */}
      <section className="px-[10px] md:px-[24px] mb-[60px] md:mb-[70px]">
        <div
          className="relative w-full rounded-[32px] overflow-hidden bg-no-repeat bg-cover bg-center lg:bg-[position:center_-110px]"
          style={{
            backgroundImage: "url('/images/uploads/2024/09/Untitled-design.jpg')",
          }}
        >
          {/* Dark 0.55 black overlay */}
          <div className="absolute inset-0 bg-black/55 rounded-[32px]" />

          {/* Content padded 131px top/bottom on desktop + 40px inner section */}
          <div className="relative z-10 py-[80px] md:py-[131px] px-4 md:px-[40px]">
            <div className="max-w-[920px] mx-auto text-center py-[20px] md:py-[40px]">
              <h1 className="text-[35px] md:text-[45px] lg:text-[56px] font-bold leading-[1.2] text-white m-0 mb-[16px]">
                Private Boat Tours
                <br />
                Through the Canals of Bangkok
              </h1>
              <h5 className="text-[18px] md:text-[20px] font-semibold leading-[1.25] text-white m-0 mb-[25px]">
                Explore Bangkok like never before with{" "}
                <b className="font-bold">Bangkok by the River Tours</b>
              </h5>

              {/* Desktop CTAs */}
              <div className="hidden sm:flex items-center justify-center gap-[40px] pt-[10px]">
                <Link
                  href="/boat-tours"
                  className="inline-block bg-[#F5A31E] hover:bg-[#ed9d1c] text-white text-[16px] font-semibold uppercase px-[20px] py-[15px] rounded-[5px] transition-colors"
                >
                  See our tours
                </Link>
                <Link
                  href="/about-us"
                  className="inline-block bg-[#69A65D] hover:bg-[#5c9451] text-white text-[16px] font-semibold uppercase px-[40px] py-[15px] rounded-[5px] transition-colors"
                >
                  About us
                </Link>
              </div>

              {/* Mobile CTAs */}
              <div className="flex sm:hidden flex-col items-center justify-center gap-3 pt-2">
                <Link
                  href="/boat-tours"
                  className="inline-block w-[199px] text-center bg-[#F5A31E] hover:bg-[#ed9d1c] text-white text-[16px] font-semibold uppercase px-[15px] py-[15px] rounded-[5px] transition-colors"
                >
                  See our tours
                </Link>
                <Link
                  href="/about-us"
                  className="inline-block w-[199px] text-center bg-[#69A65D] hover:bg-[#5c9451] text-white text-[16px] font-semibold uppercase px-[15px] py-[15px] rounded-[5px] transition-colors"
                >
                  About us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — WELCOME INTRODUCTION */}
      <section className="mb-[25px]">
        <div className="site-container text-center">
          <h2 className="text-[32px] md:text-[40px] font-bold leading-[1.3] text-[#121212] m-0">
            Welcome to <b className="text-[#F5A31E] font-bold">Bangkok by the River Tours</b>
          </h2>
          <div className="max-w-[650px] mx-auto mt-[20px] mb-[20px]">
            <p className="text-[17px] font-medium leading-[1.45] text-[#4F5E71] m-0">
              We help visitors experience Bangkok from a different perspective, right from the
              canals. Our longtail boat tours explore the canals that once shaped Bangkok and still
              play an important role for many people in Bangkok. It’s a fun and relaxed way to see
              local neighborhoods, learn about the history of the area and understand a side of
              Bangkok that many travelers miss
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 04 — FOUR SERVICE FEATURES */}
      <ServiceFeatures />

      {/* SECTION 05 — CHOOSE YOUR BOAT TOUR */}
      <section className="bg-[#F7F7F7] mt-[50px] mb-[60px] md:mb-[96px] py-[80px]">
        <div className="site-container">
          <h3 className="text-[32px] font-bold leading-[1.3] text-[#121212] m-0 mb-[24px]">
            Choose your Boat Tour
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[24px] items-stretch">
            {homepageTours.map((tour) => (
              <TourCard key={tour.slug} tour={tour} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — WHY CHOOSE US */}
      <section className="mb-[60px] md:mb-[96px]">
        <div className="site-container">
          <h3 className="text-[32px] font-bold leading-[1.3] text-[#121212] m-0 mb-[20px]">
            Why Choose Us?
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
            {/* Panel One */}
            <div
              className="relative rounded-[25px] overflow-hidden bg-cover bg-center p-[34px] lg:py-[34px] lg:pl-[37px] lg:pr-[130px] flex flex-col justify-between min-h-[280px]"
              style={{
                backgroundImage: "url('/images/uploads/2024/08/2.jpg')",
              }}
            >
              <div
                className="absolute inset-0 rounded-[25px]"
                style={{
                  backgroundImage: "linear-gradient(134deg, #F5A31E 18%, rgba(1,170,144,0) 100%)",
                }}
              />
              <div className="relative z-10">
                <h3 className="text-[28px] lg:text-[32px] font-bold leading-[1.3] text-white m-0 mb-[8px]">
                  Showing the best parts of the canals of Bangkok
                </h3>
                <p className="text-[16px] font-medium leading-[1.4] text-white m-0">
                  Discover the hidden gems and iconic sights of Bangkok&apos;s canals with our
                  expertly guided private boat tours
                </p>
              </div>
              <div className="relative z-10 mt-[40px]">
                <Link
                  href="/about-us"
                  className="inline-block bg-white hover:bg-[#69A65D] text-[#69A65D] hover:text-white text-[16px] font-semibold leading-[1.4] px-[22px] py-[14px] rounded-full transition-colors"
                >
                  Our story
                </Link>
              </div>
            </div>

            {/* Panel Two */}
            <div
              className="relative rounded-[25px] overflow-hidden bg-cover bg-center p-[34px] lg:py-[34px] lg:pl-[37px] lg:pr-[130px] flex flex-col justify-between min-h-[280px]"
              style={{
                backgroundImage: "url('/images/uploads/2024/08/3.jpg')",
              }}
            >
              <div
                className="absolute inset-0 rounded-[25px]"
                style={{
                  backgroundImage: "linear-gradient(134deg, #69A65D 18%, rgba(1,170,144,0) 100%)",
                }}
              />
              <div className="relative z-10">
                <h3 className="text-[28px] lg:text-[32px] font-bold leading-[1.3] text-white m-0 mb-[16px]">
                  We support the local communities
                </h3>
                <p className="text-[16px] font-medium leading-[1.4] text-white m-0">
                  We are committed to supporting the local communities by giving a percentage of our
                  profits back to them
                </p>
              </div>
              <div className="relative z-10 mt-[40px]">
                <Link
                  href="/giving-back"
                  className="inline-block bg-white hover:bg-[#F5A31E] text-[#F5A31E] hover:text-white text-[16px] font-semibold leading-[1.4] px-[22px] py-[14px] rounded-full transition-colors"
                >
                  Giving back
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — GOOGLE REVIEWS */}
      <section className="mb-[60px] md:mb-[80px]">
        <div className="site-container">
          <h3 className="text-[32px] font-bold leading-[1.3] text-[#121212] m-0 mb-[20px]">
            See Why Guests Love Our Tours
          </h3>
          <GoogleReviewsWidget />
        </div>
      </section>

      {/* SECTION 08 — HIGHLIGHTS OF OUR BOAT TOURS */}
      <section className="mb-[60px] md:mb-[96px]">
        <div className="site-container">
          <h3 className="text-[32px] font-bold leading-[1.3] text-[#121212] m-0 mb-[5px]">
            Highlights of Our Boat Tours
          </h3>
          <HighlightsGallery />
        </div>
      </section>

      {/* SECTION 09 — WHAT YOU WILL EXPLORE */}
      <section className="bg-[#F7F7F7] mb-[60px] md:mb-[96px] py-[80px]">
        <div className="site-container">
          <ExploreCarousel />
        </div>
      </section>

      {/* SECTION 10 — LONG-FORM SEO CONTENT */}
      <section className="mb-[48px]">
        <div className="site-container">
          <h2 className="text-[32px] md:text-[37px] font-bold leading-[1.3] text-[#121212] m-0 mb-[14px]">
            About Bangkok by the River Tours
          </h2>
          <div
            className="seo-longform"
            dangerouslySetInnerHTML={{ __html: HOME_SEO_HTML }}
          />
        </div>
      </section>

      {/* SECTION 11 — FREQUENTLY ASKED QUESTIONS */}
      <section className="mb-[60px] md:mb-[96px]">
        <div className="site-container">
          <div className="mb-[20px]">
            <h3 className="text-[32px] font-bold leading-[1.3] text-[#121212] m-0">
              Frequently asked questions
            </h3>
            <p className="mt-[10px] mb-0 text-[16px] font-medium leading-[1.45] text-[#4F5E71]">
              Here are some of our frequently asked questions. If you have any additional inquiries,
              please contact us and we&apos;re happy to assist.
            </p>
          </div>
          <FaqAccordion items={HOME_FAQS} defaultOpenIndex={0} />
        </div>
      </section>

      {/* SECTION 12 — CONTACT INFORMATION BLOCKS */}
      <ContactInfoBlocks variant="home" />

      {/* SECTION 13 — CONTACT FORM */}
      <ContactFormSection />
    </div>
  );
}
