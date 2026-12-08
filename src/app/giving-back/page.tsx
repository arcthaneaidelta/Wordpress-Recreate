import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { TourCard } from "@/components/shared/TourCard";
import { getHomepageTours } from "@/data/tours";

export const metadata: Metadata = {
  title: "Giving back - Bangkok by the River",
  description:
    "See how Bangkok by the River Tours supports Thonburi canal communities by donating 5% of profits and visiting local markets, shops, and boat vendors.",
};

export default function GivingBackPage() {
  const featuredTours = getHomepageTours();

  return (
    <main className="bg-white pb-16">
      {/* Top Breadcrumb + Heading */}
      <section className="mt-[36px] mb-[40px]">
        <div className="site-container">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Giving back" },
            ]}
          />
          <h2 className="text-[34px] md:text-[40px] font-bold leading-[1.2] text-[#121212] m-0">
            Giving back
          </h2>
          <h5 className="mt-1.5 mb-0 text-[16px] font-medium leading-[1.3] text-[#4F5E71]">
            See what we do to give back
          </h5>
        </div>
      </section>

      {/* Panoramic Rounded Banner */}
      <section className="px-[15px] md:px-[24px] mb-[60px] lg:mb-[80px]">
        <div
          className="w-full h-[180px] md:h-[302px] rounded-[16px] bg-center bg-no-repeat bg-cover"
          style={{
            backgroundImage: 'url("/images/uploads/2024/08/about-us-bangkokbytheriver.jpg")',
          }}
          role="img"
          aria-label="Giving back to Bangkok canal communities"
        />
      </section>

      {/* Centered Intro: This is our way of giving back */}
      <section className="mb-[40px] md:mb-[60px]">
        <div className="site-container">
          <div className="max-w-[890px] mx-auto text-center">
            <h1 className="text-[30px] md:text-[40px] lg:text-[56px] font-bold leading-[1.15] text-[#121212] mt-0 mb-[21px]">
              This is our way of giving back
            </h1>
            <p className="m-0 text-[16px] font-semibold leading-[1.55] text-[#4F5E71]">
              We donate a portion of our profits to meaningful causes, aiming to make a positive
              impact and express our gratitude for the support we&apos;ve received. Additionally,
              our tours include visits to local shops and markets.
            </p>
          </div>
        </div>
      </section>

      {/* 50/50 Row 1: Donating a percentage of our profit */}
      <section className="py-[36px] md:py-[50px]">
        <div className="site-container">
          <div className="flex flex-col-reverse md:flex-row items-center gap-8 lg:gap-[82px]">
            <div className="w-full md:w-1/2">
              <img
                src="/images/uploads/2024/09/give-bangkok-bangkok-1024x1024.jpg"
                alt="Giving back to local canal communities in Bangkok"
                className="w-full h-auto rounded-[16px] object-cover block"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-[30px] md:text-[40px] lg:text-[56px] font-bold leading-[1.12] text-[#121212] mt-0 mb-[21px]">
                Donating a percentage of our profit
              </h3>
              <div className="space-y-4 text-[16px] font-semibold leading-[1.55] text-[#4F5E71]">
                <p className="m-0">
                  At Bangkok by the River Tours, we believe tourism should benefit the communities
                  we visit. Our tours take place in local neighborhoods along the canals of
                  Bangkok, where people live and work every day. These areas welcome visitors and
                  allow us to share an authentic side of Bangkok. For that reason, we donate 5% of
                  our profits to projects that support local residents. These initiatives focus on
                  real needs in the communities we operate in. For example, funds may support
                  local schools, community activities, small family businesses, or cultural
                  projects. By giving back in this way, we aim to protect the character and
                  culture that make Bangkok’s canal communities unique.
                </p>
                <p className="m-0">
                  Supporting local communities is an important part of how we run our business. We
                  want every tour to create a positive impact, not only for travelers but also for
                  the people who live in these neighborhoods. When you join one of our canal tours
                  in Bangkok, you are not only exploring a quieter and more authentic side of the
                  city. You are also contributing to local projects and helping support the
                  communities that welcome visitors every day. Through this approach, we hope to
                  create meaningful travel experiences while helping the area where I grew up.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 50/50 Row 2: Stopping at local markets and vendors */}
      <section className="py-[36px] md:py-[50px]">
        <div className="site-container">
          <div className="flex flex-col md:flex-row items-center gap-8 lg:gap-[82px]">
            <div className="w-full md:w-1/2">
              <h3 className="text-[30px] md:text-[40px] lg:text-[56px] font-bold leading-[1.12] text-[#121212] mt-0 mb-[21px]">
                Stopping at local markets and vendors
              </h3>
              <div className="space-y-4 text-[16px] font-semibold leading-[1.55] text-[#4F5E71]">
                <p className="m-0">
                  Our tours focus on authentic local experiences. During the tour, we often stop
                  at small cafés, local shops and traditional markets. Those places are run by
                  people who live in the area. These stops give you the chance to see daily life
                  along the canals while supporting local businesses. You might enjoy a coffee at
                  a neighborhood café, explore a small family-run shop, or visit a floating
                  market. These places are not large tourist spots. They are local businesses that
                  depend on visitors. When you buy something during the tour, your money goes
                  directly to the people who live and work in the area.
                </p>
                <p className="m-0">
                  Sometimes during the boat tour you may also see vendors selling food, fruit, or
                  small products from boats on the canals. This is a traditional way of selling
                  goods that has existed in Bangkok for many generations. If you like, you can buy
                  something directly from these vendors while sitting on the boat. It is a simple
                  but memorable experience and a great way to interact with local people. At the
                  same time, it helps support families who still follow this traditional way of
                  life.
                </p>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <img
                src="/images/uploads/2024/09/bangkok-canal-seller-1.jpg"
                alt="Traditional canal vendor on boat in Bangkok"
                className="w-full h-auto rounded-[16px] object-cover block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tour Cards Row */}
      <section className="pt-8">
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
