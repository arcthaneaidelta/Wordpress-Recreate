import React from "react";

export function ContactInfoBlocks({
  variant = "home",
}: {
  variant?: "home" | "inner";
}) {
  return (
    <section className="bg-[#F7F7F7] pt-[70px] pb-[20px]">
      <div className="site-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Block 1: Email */}
          <div className="px-[10px] flex flex-col items-center text-center">
            <div className="w-[65px] h-[72px] flex items-center justify-center">
              <img
                src="/images/uploads/2024/08/email.png"
                alt="email"
                className="max-w-full max-h-full object-contain"
              />
            </div>
            <h3 className="mt-[20px] mb-0 text-[24px] font-bold leading-[1.3] text-[#121212]">
              Email
            </h3>
            <p className="mt-[24px] mb-0 text-[16px] font-medium leading-[1.4] text-[#4F5E71] max-w-[340px]">
              You can send us an email, and we will do our best to respond within 24 hours.
            </p>
            <div className="mt-[24px]">
              <a
                href="mailto:hello@bangkokbytheriver.com"
                className="text-[16px] font-semibold text-[#F5A31E] hover:underline"
              >
                hello@bangkokbytheriver.com
              </a>
            </div>
          </div>

          {/* Block 2: Phone */}
          <div className="px-[10px] flex flex-col items-center text-center">
            <div className="w-[60px] h-[72px] flex items-center justify-center">
              <img
                src="/images/uploads/2024/08/phone.png"
                alt="phone"
                className="max-w-full max-h-full object-contain"
              />
            </div>
            <h3 className="mt-[20px] mb-0 text-[24px] font-bold leading-[1.3] text-[#121212]">
              Phone
            </h3>
            <p className="mt-[24px] mb-0 text-[16px] font-medium leading-[1.4] text-[#4F5E71] max-w-[340px]">
              You can reach us by phone or send a message (Line or WhatsApp) using the number
              provided below.
            </p>
            <div className="mt-[24px]">
              <a
                href="https://wa.me/66650595953"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[16px] font-semibold text-[#F5A31E] hover:underline"
              >
                +66 65 059 5953
              </a>
            </div>
          </div>

          {/* Block 3: Meeting Point / Location */}
          <div className="px-[10px] flex flex-col items-center text-center">
            <div className="w-[60px] h-[72px] flex items-center justify-center">
              <img
                src="/images/uploads/2024/08/placeholder.png"
                alt="placeholder"
                className="max-w-full max-h-full object-contain"
              />
            </div>
            <h3 className="mt-[20px] mb-0 text-[24px] font-bold leading-[1.3] text-[#121212]">
              {variant === "home" ? "Meeting Point" : "Location"}
            </h3>
            {variant === "home" ? (
              <p className="mt-[24px] mb-0 text-[16px] font-medium leading-[1.45] text-[#4F5E71]">
                Metro MRT Bang Phai (BL33), Exit 1
                <br />
                ใต้สถานีรถไฟฟ้าเอ็มอาร์ที บางไผ่, ทางออก 1 (ลิฟท์)
                <br />
                Phetkasem 19/1, Phasi Charoen, Bangkok
              </p>
            ) : (
              <p className="mt-[24px] mb-0 text-[16px] font-medium leading-[1.4] text-[#4F5E71] max-w-[340px]">
                This is the location where we will meet for the beginning of the boat tour
              </p>
            )}
            <div className="mt-[24px]">
              <a
                href="https://maps.app.goo.gl/5yxoLbHgEbPBBZZv5?g_st=il"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[16px] font-semibold text-[#F5A31E] hover:underline"
              >
                {variant === "home" ? "View on Google Maps" : "View on Google Map"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
