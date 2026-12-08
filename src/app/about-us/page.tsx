import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { ContactInfoBlocks } from "@/components/shared/ContactInfoBlocks";

export const metadata: Metadata = {
  title: "About us - Bangkok by the River",
  description:
    "Explore Bangkok in a more personal way with our private canal boat tours. Meet founder Panatda and our local boat captains and guides in Thonburi.",
};

export default function AboutUsPage() {
  return (
    <main className="bg-white">
      {/* Top Breadcrumb + Heading */}
      <section className="mt-[36px] mb-[40px]">
        <div className="site-container">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "About us" },
            ]}
          />
          <h2 className="text-[34px] md:text-[40px] font-bold leading-[1.2] text-[#121212] m-0">
            About us
          </h2>
          <h5 className="mt-1.5 mb-0 text-[16px] font-medium leading-[1.3] text-[#4F5E71]">
            Let’s explore what we do!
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
          aria-label="Bangkok by the River canal boat tours panoramic banner"
        />
      </section>

      {/* Centered Intro: What Makes us Unique */}
      <section className="mb-[40px] md:mb-[60px]">
        <div className="site-container">
          <div className="max-w-[890px] mx-auto text-center">
            <h1 className="text-[30px] md:text-[40px] lg:text-[56px] font-bold leading-[1.15] text-[#121212] mt-0 mb-[21px]">
              What Makes us Unique
            </h1>
            <div className="space-y-4 text-[16px] font-semibold leading-[1.55] text-[#4F5E71]">
              <p className="m-0">
                Explore Bangkok in a more personal way with our private canal boat tours. Our
                guides are locals who know the area well and enjoy sharing it with visitors.
                Instead of only visiting the well known attractions, we walk through
                neighborhoods, small streets, and places many travelers never see.
              </p>
              <p className="m-0">
                Along the way you’ll discover temples, local markets, and everyday corners of
                the city that often go unnoticed. We take our time and keep the experience
                relaxed, so you can ask questions and really take in the surroundings. It’s a
                simple way to get a better feel for Bangkok and see the city from a different
                perspective.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 50/50 Row 1: About the founder */}
      <section className="py-[36px] md:py-[50px]">
        <div className="site-container">
          <div className="flex flex-col-reverse md:flex-row items-center gap-8 lg:gap-[82px]">
            <div className="w-full md:w-1/2">
              <img
                src="/images/uploads/2025/07/JPEG-image-4598-AB7D-99-0-600x600.jpeg"
                alt="Founder bangkok by the river tour"
                className="w-full h-auto rounded-[16px] object-cover block"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-[30px] md:text-[40px] lg:text-[56px] font-bold leading-[1.12] text-[#121212] mt-0 mb-[21px]">
                About the founder
              </h3>
              <div className="space-y-4 text-[16px] font-semibold leading-[1.55] text-[#4F5E71]">
                <p className="m-0">
                  Hi, I’m Panatda, the founder of Bangkok by the River. I was born and raised in
                  this part of Bangkok and have lived here my whole life. It’s a place I know well
                  and still enjoy every day. After working in tourism for more than six years, I
                  decided in 2024 to start my own tour company. The idea was simple. I wanted to
                  share the places and small details of this area that many visitors normally
                  don’t get to see.
                </p>
                <p className="m-0">
                  Today I work with a small team of local boat drivers and guides who also grew up
                  in this part of Bangkok or have lived here for a long time. We all care about
                  showing Bangkok in a genuine way. Our boat tours are not just about explaining
                  history or pointing out landmarks. We try to give guests a real feeling of the
                  neighborhoods, the culture and the daily life around us.
                </p>
                <p className="m-0">
                  The tours begin close to the school where I studied as a child. Every time I
                  meet guests there, it reminds me of the many years I spent walking through these
                  same streets. Those memories are part of the reason I enjoy this work so much.
                  My goal is to keep improving our tours so visitors can experience Bangkok in a
                  personal and meaningful way. I’m always happy to welcome travelers here and
                  share the place I still call home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 50/50 Row 2: About our tours */}
      <section className="py-[36px] md:py-[50px]">
        <div className="site-container">
          <div className="flex flex-col md:flex-row items-center gap-8 lg:gap-[82px]">
            <div className="w-full md:w-1/2">
              <h3 className="text-[30px] md:text-[40px] lg:text-[56px] font-bold leading-[1.12] text-[#121212] mt-0 mb-[21px]">
                About our tours
              </h3>
              <div className="space-y-4 text-[16px] font-semibold leading-[1.55] text-[#4F5E71]">
                <p className="m-0">
                  Bangkok has a lot more to offer than its famous temples and busy streets. On the
                  Thonburi side of the city, there is a large network of canals where people still
                  live much as they have for generations. You&apos;ll pass wooden houses, small
                  temples, local markets, and people going about their daily routines. This is the
                  part of Bangkok we know best, and it&apos;s the area we enjoy showing our
                  guests.
                </p>
                <p className="m-0">
                  All our boat tours are private, so you&apos;ll never have to share the boat with
                  strangers. We offer different tour lengths, from short canal trips to longer
                  tours with stops at temples, local communities, and weekend floating markets.
                  You can choose a traditional Thai flatboat or a longtail boat, depending on your
                  group size and preference. We also keep our itineraries flexible, so there is
                  room to adjust the stops to your interests.
                </p>
                <p className="m-0">
                  Our tours are operated by local boat captains who know these waterways well. If
                  you&apos;d like to learn more about the places you pass, you can also book a
                  Licensed English-Speaking Guide. We prefer to keep our groups small and our
                  tours relaxed, giving you time to enjoy the canals, take photographs, and
                  explore places that are often overlooked by visitors to Bangkok.
                </p>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <img
                src="/images/uploads/2026/11/meeting-point-bangkok-by-the-river-2.jpg"
                alt="Bangkok by the River boat tours"
                className="w-full h-auto rounded-[16px] object-cover block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Contact Info Blocks */}
      <div className="mt-[30px] md:mt-[50px] bg-[#F7F7F7] pb-[30px]">
        <ContactInfoBlocks variant="inner" />
      </div>
    </main>
  );
}
