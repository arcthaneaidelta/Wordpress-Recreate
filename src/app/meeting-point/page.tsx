import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { ContactInfoBlocks } from "@/components/shared/ContactInfoBlocks";

export const metadata: Metadata = {
  title: "Meeting point - Bangkok by the River",
  description:
    "How to find our Bangkok by the River office directly beneath MRT Bang Phai Station (BL33), Exit 1 on Phetkasem Road, Phasi Charoen, Bangkok.",
};

export default function MeetingPointPage() {
  return (
    <main className="bg-white">
      {/* Top Breadcrumb + Heading */}
      <section className="mt-[36px] mb-[40px]">
        <div className="site-container">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Meeting point" },
            ]}
          />
          <h2 className="text-[34px] md:text-[40px] font-bold leading-[1.2] text-[#121212] m-0">
            How to Find Us
          </h2>
          <h5 className="mt-1.5 mb-0 text-[16px] font-medium leading-[1.3] text-[#4F5E71]">
            Getting to our meeting point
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
          aria-label="Getting to Bangkok by the River meeting point"
        />
      </section>

      {/* Centered Intro: Getting to Our Meeting Point */}
      <section className="mb-[40px] md:mb-[60px]">
        <div className="site-container">
          <div className="max-w-[890px] mx-auto text-center">
            <h1 className="text-[30px] md:text-[40px] lg:text-[56px] font-bold leading-[1.15] text-[#121212] mt-0 mb-[21px]">
              Getting to Our Meeting Point
            </h1>
            <div className="space-y-4 text-[16px] font-semibold leading-[1.55] text-[#4F5E71]">
              <p className="m-0">
                Our meeting point is at the Bangkok by the River office, located directly beneath
                MRT Bang Phai Station (BL33), Exit 1. The office is easy to reach by public
                transport, taxi, or Grab.
              </p>
              <p className="m-0">
                When you arrive, our team will welcome you at the office and provide some
                information about your upcoming boat tour. We&apos;ll explain what to expect
                during the trip, answer any questions you may have, and make sure everything is
                ready before departure. Our office also has clean toilets, and there is a
                restaurant nearby if you&apos;d like something to eat or drink before your tour.
              </p>
              <p className="m-0">
                From our office, it&apos;s just a 200-meter walk to the pier where your private
                boat will be waiting. Our team will show you the way, so you can start your
                journey through Bangkok&apos;s canals without any hassle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 50/50 Row 1: Coming by Taxi or Grab */}
      <section className="py-[36px] md:py-[50px]">
        <div className="site-container">
          <div className="flex flex-col-reverse md:flex-row items-center gap-8 lg:gap-[82px]">
            <div className="w-full md:w-1/2">
              <img
                src="/images/uploads/2026/11/MEETING-POINT-MRT-Bang-Phai-600x600.jpg"
                alt="MEETING POINT MRT Bang Phai"
                className="w-full h-auto rounded-[16px] object-cover block"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-[30px] md:text-[40px] lg:text-[56px] font-bold leading-[1.12] text-[#121212] mt-0 mb-[21px]">
                Coming by Taxi or Grab
              </h3>
              <div className="space-y-4 text-[16px] font-semibold leading-[1.55] text-[#4F5E71]">
                <p className="m-0">
                  Getting to our meeting point by taxi or Grab is easy, especially if you prefer
                  to travel directly from your hotel without using public transport. Simply enter
                  Bangkok by the River as your destination in Google Maps or the Grab app. Our
                  office is located directly beneath MRT Bang Phai Station (BL33), near Exit 1, on
                  Phetkasem Road. Most taxi and Grab drivers can follow the navigation directions
                  to reach our location.
                </p>
                <p className="m-0">
                  If you&apos;re taking a regular taxi, we recommend showing the driver our
                  location on Google Maps to avoid any confusion. You can use the link below to
                  find our exact location and get directions from your hotel. Travel times can
                  vary depending on where you&apos;re staying and the traffic conditions, so we
                  recommend allowing some extra time.
                </p>
                <p className="m-0">
                  Once you arrive at MRT Bang Phai Station, look for our office beneath the
                  station near Exit 1. Our team will be there to welcome you and help you get
                  ready for your private canal boat tour.
                </p>
                <p className="m-0">
                  <strong className="text-[#121212]">Google Maps:</strong>{" "}
                  <a
                    href="https://maps.app.goo.gl/1LhpcHkTSJGxNkt28"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F5A31E] underline hover:text-[#d88c11]"
                  >
                    https://maps.app.goo.gl/1LhpcHkTSJGxNkt28
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 50/50 Row 2: Getting here by MRT */}
      <section className="py-[36px] md:py-[50px]">
        <div className="site-container">
          <div className="flex flex-col md:flex-row items-center gap-8 lg:gap-[82px]">
            <div className="w-full md:w-1/2">
              <h3 className="text-[30px] md:text-[40px] lg:text-[56px] font-bold leading-[1.12] text-[#121212] mt-0 mb-[21px]">
                Getting here by MRT
              </h3>
              <div className="space-y-4 text-[16px] font-semibold leading-[1.55] text-[#4F5E71]">
                <p className="m-0">
                  Taking the MRT is one of the easiest and most convenient ways to reach our
                  meeting point. Our office is located directly beneath MRT Bang Phai Station
                  (BL33) on the Blue Line, making it easy to travel here from different parts of
                  the city. The MRT connects to several major areas of Bangkok, including
                  Sukhumvit, Silom, Chinatown, and the historic Old Town. If you&apos;re staying
                  near a BTS Skytrain station, you can also transfer to the MRT Blue Line at one
                  of the connecting stations.
                </p>
                <p className="m-0">
                  Once you arrive at Bang Phai Station, follow the signs to Exit 1 (elevator).
                  Take the elevator down to street level, and you&apos;ll find the Bangkok by the
                  River office directly beneath the station on Phetkasem Road. There&apos;s no
                  need to arrange additional transportation or walk a long distance from the
                  station. Simply head to our office, where our team will be waiting to welcome
                  you.
                </p>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <img
                src="/images/uploads/2026/11/meeting-point-bangkok-by-the-river-2.jpg"
                alt="Bangkok by the River office beneath MRT Bang Phai Exit 1"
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
