import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { ToursArchiveGrid } from "@/components/tours/ToursArchiveGrid";
import { getArchiveTours } from "@/data/tours";
import { BOAT_TOURS_FAQS } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Boat tours in Bangkok - Bangkok by the River",
  description:
    "Compare our private and traditional canal boat tours in Bangkok. Choose from 2, 3, and 4-hour Thonburi canal trips by longtail boat or Thai flatboat.",
};

const BOAT_TOURS_SEO_HTML = `<h3>Private &amp; traditional boat tours in Bangkok</h3>
<p>See Bangkok in a special way with our private and traditional canal boat tours. Step into the boat and ride through the old canals. In Thailand we call the canals “klongs.” These canals show you the quiet and local side of Bangkok. Our boat tours are calm, comfortable and full of local charm. You can choose a short tour or a longer one. We offer currently seven different boat tours. However, we also offer the option to customize the boat tour yourself. During one of our tours, you’ll see wooden houses, small temples and people living by the water. Most of the Bangkok canal tours by Bangkok by The River Tours include one or multiple stops. During those stops, you can explore temples, floating markets and other interesting places. Every tour is led by a friendly local boat driver. Most of our tours also offer the option to book an English speaking guide. With some of our tours, an English guide is already included in the tour.&nbsp;</p>
<h4>What to expect during our Bangkok canal tours</h4>
<p>Our private Bangkok canal tours take you on a relaxing ride through the canals. You will see a quieter and more local side of Bangkok. The boat tours are done by long-tail boat or traditional flat boat. You have the option yourself to choose which one you prefer. On the pages of the boat tours itself, you can find the differences between the two boats. We offer many types of boat tours in Bangkok. You can choose a short 1-hour boat ride or a 4-hour tour with a local guide. Some tours focus on temples, while others include stops at floating markets or quiet neighborhoods. If you love sunsets, we have a special afternoon Bangkok boat tour just for that. On weekends, we also offer a canal tour to the floating market. Most of our khlong tours include stops where you can take photos, visit temples, or just walk around. The boat driver will take good care of you and help you enjoy the ride. All our tours are peaceful, slow-paced and easy to enjoy. No matter which tour you pick, you will see Bangkok from a new point of view. If you’re not sure which tour is best for you, we can help you choose or even create a special tour just for you. Our team can help you 7 days a week by email, phone, Line or Whatsapp.</p>
<h4>Why choose a private boat tour in Bangkok?</h4>
<p>There are many good reasons to choose a private boat tour in Bangkok. One of the biggest is that you don’t need to join a large group or follow a fixed plan from a tour agency. It’s just you, your partner, your family, or your friends on the boat. This makes the trip more quiet, comfortable, and personal. If your group is small. It also gives you more space on the boat to relax and enjoy the ride.</p>
<p>Another great thing about our private Boat tours in Bangkok is the freedom they give you. You can take your time and stop when you want. If you see a temple, market, or something interesting, just tell the boat driver and they will stop. You don’t have to rush or follow other people.</p>
<p>We also let you choose the type of boat you prefer. You can ask to visit certain places or skip places that don’t interest you. We’re happy to help you plan the perfect canal boat tour.</p>`;

export default function BoatToursPage() {
  const tours = getArchiveTours();

  return (
    <main className="bg-white pb-16">
      {/* Header Section */}
      <section className="pt-[36px] pb-[28px]">
        <div className="site-container">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Boat tours in Bangkok" },
            ]}
          />
          <h1 className="text-[36px] md:text-[40px] font-bold leading-[1.2] text-[#121212] m-0">
            Tours
          </h1>
          <p className="mt-1.5 mb-0 text-[16px] font-medium leading-[1.4] text-[#4F5E71]">
            Compare our boat tours
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section>
        <div className="site-container space-y-[48px]">
          <ToursArchiveGrid tours={tours} />

          {/* Frequently Asked Questions */}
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

          {/* Long-form SEO Content */}
          <div
            className="seo-longform pt-2"
            dangerouslySetInnerHTML={{ __html: BOAT_TOURS_SEO_HTML }}
          />
        </div>
      </section>
    </main>
  );
}
