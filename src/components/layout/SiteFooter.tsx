import React from "react";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-[#1E1E1E] text-[#AAAFB6] pt-[48px] pb-[26px]">
      <div className="site-container">
        <div className="flex flex-col md:flex-row flex-wrap">
          {/* Column 1: Brand + License + Contact (35% on desktop) */}
          <div className="w-full md:w-[35%] pr-0 md:pr-6 mb-8 md:mb-0 flex flex-col gap-[24px]">
            <div>
              <Link href="/" className="inline-block">
                <img
                  src="/images/uploads/2023/07/logo-bangkokbytheriver-footer.png"
                  alt="Bangkok by the River Tours"
                  width={714}
                  height={119}
                  className="w-[60%] max-w-[260px] h-auto block"
                />
              </Link>
            </div>

            <p className="text-[16px] font-medium leading-[1.4] text-white m-0 pr-3">
              At Bangkok by the River Tours, we specialize in offering private longtail boat
              tours that allow you to experience Bangkok in a unique and authentic way
              <br />
              <br />
              License number: 14/04492
            </p>

            <ul className="list-none p-0 m-0 space-y-[9px] text-[16px] font-medium leading-[1.4] text-[#AAAFB6]">
              <li className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mr-[8px] flex-shrink-0"
                >
                  <path
                    d="M12 12.75C13.6569 12.75 15 11.4069 15 9.75C15 8.09315 13.6569 6.75 12 6.75C10.3431 6.75 9 8.09315 9 9.75C9 11.4069 10.3431 12.75 12 12.75Z"
                    stroke="#AAAFB6"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M19.5 9.75C19.5 16.5 12 21.75 12 21.75C12 21.75 4.5 16.5 4.5 9.75C4.5 7.76088 5.29018 5.85322 6.6967 4.4467C8.10322 3.04018 10.0109 2.25 12 2.25C13.9891 2.25 15.8968 3.04018 17.3033 4.4467C18.7098 5.85322 19.5 7.76088 19.5 9.75V9.75Z"
                    stroke="#AAAFB6"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Bangkok, Thailand</span>
              </li>
              <li>
                <a
                  href="tel:+66650595953"
                  className="inline-flex items-center text-[#AAAFB6] hover:text-[#F5A31E] transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="22"
                    viewBox="0 0 24 25"
                    fill="none"
                    className="mr-[8px] flex-shrink-0"
                  >
                    <path
                      d="M14.9437 3.7627C16.2159 4.10411 17.3758 4.77412 18.3072 5.70549C19.2386 6.63685 19.9086 7.79681 20.25 9.06894"
                      stroke="#AAAFB6"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8.67187 11.7125C9.44364 13.3062 10.7324 14.5917 12.3281 15.3594C12.4458 15.4151 12.576 15.4392 12.7059 15.4294C12.8358 15.4195 12.9608 15.376 13.0687 15.3031L15.4125 13.7375C15.516 13.6672 15.6357 13.6244 15.7603 13.6129C15.8849 13.6014 16.0104 13.6217 16.125 13.6719L20.5125 15.5562C20.6625 15.6186 20.7877 15.7286 20.869 15.8692C20.9504 16.0098 20.9832 16.1733 20.9625 16.3344C20.8234 17.4197 20.2937 18.4173 19.4723 19.1403C18.6509 19.8633 17.5943 20.2622 16.5 20.2625C13.1185 20.2625 9.87548 18.9192 7.48439 16.5281C5.0933 14.137 3.75 10.894 3.75 7.51248C3.75025 6.41823 4.1492 5.36156 4.87221 4.54019C5.59522 3.71882 6.59274 3.18904 7.67812 3.04998C7.83922 3.02929 8.00266 3.06213 8.14326 3.14344C8.28386 3.22475 8.39384 3.35003 8.45625 3.49998L10.3406 7.89686C10.3896 8.00968 10.4101 8.13283 10.4003 8.25545C10.3905 8.37806 10.3507 8.49638 10.2844 8.59998L8.71875 10.9812C8.64905 11.0889 8.60814 11.2127 8.59993 11.3407C8.59172 11.4688 8.61649 11.5968 8.67187 11.7125V11.7125Z"
                      stroke="#AAAFB6"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M13.9875 7.3252C14.6215 7.52505 15.1979 7.87481 15.6679 8.34482C16.1379 8.81484 16.4877 9.39125 16.6875 10.0252"
                      stroke="#AAAFB6"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>+66 65 059 5953 (faster response)</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@bangkokbytheriver.com"
                  className="inline-flex items-center text-[#AAAFB6] hover:text-[#F5A31E] transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="22"
                    viewBox="0 0 24 25"
                    fill="none"
                    className="mr-[8px] flex-shrink-0"
                  >
                    <path
                      d="M3 5.2627H21V18.0127C21 18.2116 20.921 18.4024 20.7803 18.543C20.6397 18.6837 20.4489 18.7627 20.25 18.7627H3.75C3.55109 18.7627 3.36032 18.6837 3.21967 18.543C3.07902 18.4024 3 18.2116 3 18.0127V5.2627Z"
                      stroke="#AAAFB6"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21 5.2627L12 13.5127L3 5.2627"
                      stroke="#AAAFB6"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>hello@bangkokbytheriver.com</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Information (22% on desktop) */}
          <div className="w-full sm:w-1/2 md:w-[22%] mb-8 md:mb-0 flex flex-col gap-[24px]">
            <p className="text-[16px] font-bold leading-[1.4] text-white m-0">
              Information
            </p>
            <ul className="list-none p-0 m-0 space-y-[14px] text-[16px] font-medium leading-[1.4]">
              <li>
                <Link
                  href="/about-us"
                  className="text-[#AAAFB6] hover:text-[#F5A31E] transition-colors"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-[#AAAFB6] hover:text-[#F5A31E] transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="text-[#AAAFB6] hover:text-[#F5A31E] transition-colors"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/giving-back"
                  className="text-[#AAAFB6] hover:text-[#F5A31E] transition-colors"
                >
                  Giving back
                </Link>
              </li>
              <li>
                <Link
                  href="/boat-tours"
                  className="text-[#AAAFB6] hover:text-[#F5A31E] transition-colors"
                >
                  Packages &amp; prices
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-[#AAAFB6] hover:text-[#F5A31E] transition-colors"
                >
                  Our blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Our tours (23% on desktop) */}
          <div className="w-full sm:w-1/2 md:w-[23%] mb-8 md:mb-0 flex flex-col gap-[24px]">
            <p className="text-[16px] font-bold leading-[1.4] text-white m-0">
              Our tours
            </p>
            <ul className="list-none p-0 m-0 space-y-[14px] text-[16px] font-medium leading-[1.4]">
              <li>
                <Link
                  href="/tours/one-hour-boat-tour"
                  className="text-[#AAAFB6] hover:text-[#F5A31E] transition-colors"
                >
                  1 Hour Private Boat Tour
                </Link>
              </li>
              <li>
                <Link
                  href="/tours/two-hour-boat-tour-bangkok"
                  className="text-[#AAAFB6] hover:text-[#F5A31E] transition-colors"
                >
                  2 Hours Private Boat Tour
                </Link>
              </li>
              <li>
                <Link
                  href="/tours/three-hour-boat-tour-bangkok"
                  className="text-[#AAAFB6] hover:text-[#F5A31E] transition-colors"
                >
                  3 Hours Private Boat Tour (weekdays)
                </Link>
              </li>
              <li>
                <Link
                  href="/tours/three-hour-canal-boat-tour-weekends"
                  className="text-[#AAAFB6] hover:text-[#F5A31E] transition-colors"
                >
                  3 Hours Private Boat Tour (weekends)
                </Link>
              </li>
              <li>
                <Link
                  href="/tours/four-hour-boat-tour-bangkok"
                  className="text-[#AAAFB6] hover:text-[#F5A31E] transition-colors"
                >
                  4 Hours Private Boat Tour
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Follow Us (20% on desktop) */}
          <div className="w-full md:w-[20%] flex flex-col gap-[24px]">
            <p className="text-[16px] font-bold leading-[1.4] text-white m-0">
              Follow Us
            </p>
            <div className="flex items-center gap-[16px]">
              <a
                href="https://www.facebook.com/bangkokbytheriver"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-[40px] h-[40px] rounded-[6px] bg-[#3B5998] inline-flex items-center justify-center text-white hover:opacity-90 transition-opacity"
              >
                <svg
                  aria-hidden="true"
                  className="w-[20px] h-[20px] fill-current"
                  viewBox="0 0 512 512"
                >
                  <path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/bangkokbytheriver/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-[40px] h-[40px] rounded-[6px] bg-[#CF3881] inline-flex items-center justify-center text-white hover:opacity-90 transition-opacity"
              >
                <svg
                  aria-hidden="true"
                  className="w-[20px] h-[20px] fill-current"
                  viewBox="0 0 448 512"
                >
                  <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-[31px] py-[22px]">
          <div className="w-full h-[1px] bg-[#383D43]" />
        </div>

        {/* Bottom Copyright */}
        <div className="text-center">
          <p className="m-0 text-[16px] font-medium leading-[1.4] text-[#AAAFB6]">
            © 2024 - 2026 – Bangkokbytheriver.com
          </p>
        </div>
      </div>
    </footer>
  );
}
