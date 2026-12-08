import React from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { PhotoGalleryGrid } from "@/components/gallery/PhotoGalleryGrid";
import { GALLERY_PHOTOS } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Gallery - Bangkok by the River",
  description:
    "Browse photos of our long-tail boats, traditional Thai flat boats, Wat Paknam Big Buddha, Baan Silapin Artist House, and Thonburi canal life in Bangkok.",
};

export default function GalleryPage() {
  return (
    <main className="bg-white pb-20">
      <section className="pt-[36px] pb-[24px]">
        <div className="site-container">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Gallery" },
            ]}
          />
          <h1 className="text-[32px] md:text-[36px] font-bold leading-[1.25] text-[#121212] m-0">
            Our photos
          </h1>
        </div>
      </section>

      <section>
        <div className="site-container">
          <PhotoGalleryGrid photos={GALLERY_PHOTOS} />
        </div>
      </section>
    </main>
  );
}
