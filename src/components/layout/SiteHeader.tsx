"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileToursOpen, setMobileToursOpen] = useState(false);
  const [mobile2HrOpen, setMobile2HrOpen] = useState(false);
  const [mobile3HrOpen, setMobile3HrOpen] = useState(false);
  const [mobileInfoOpen, setMobileInfoOpen] = useState(false);

  const isHome = pathname === "/";
  const isToursActive = pathname?.startsWith("/tours") || pathname?.startsWith("/boat-tours");
  const isInfoActive =
    pathname === "/gallery" ||
    pathname === "/meeting-point" ||
    pathname === "/blog" ||
    pathname === "/privacy-policy" ||
    pathname === "/terms-of-service" ||
    pathname === "/long-tail-boat-tour-bangkok" ||
    pathname === "/sunset-in-bangkok";

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={`w-full bg-white relative z-50 ${
        isHome ? "" : "border-b border-[#E8EDF1]"
      }`}
    >
      <div className="site-container py-4 flex items-center justify-between">
        {/* Left Logo */}
        <div className="flex-shrink-0">
          <Link href="/" className="block" aria-label="Bangkok by the River Home">
            <img
              src="/images/uploads/2023/10/logo-bangkokbytheriver-1.png"
              alt="Bangkok by the River Tours"
              width={533}
              height={253}
              className="w-[140px] h-auto block"
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center justify-center"
        >
          <ul className="flex items-center gap-[40px] m-0 p-0 list-none">
            {/* Home */}
            <li className="relative">
              <Link
                href="/"
                className={`relative inline-block py-2 text-[16px] font-semibold leading-[1.5] transition-colors ${
                  isHome ? "text-[#F5A31E]" : "text-[#121212] hover:text-[#F5A31E]"
                }`}
              >
                Home
                {isHome && (
                  <span className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-[29px] h-[2px] bg-[#F5A31E]" />
                )}
              </Link>
            </li>

            {/* Our boat tours (2-level dropdown) */}
            <li className="relative group">
              <Link
                href="/boat-tours"
                className={`relative inline-flex items-center gap-1.5 py-2 text-[16px] font-semibold leading-[1.5] transition-colors ${
                  isToursActive
                    ? "text-[#F5A31E]"
                    : "text-[#121212] hover:text-[#F5A31E]"
                }`}
              >
                Our boat tours
                <svg
                  className="w-3.5 h-3.5 transition-transform group-hover:rotate-180"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
                {isToursActive && (
                  <span className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-[29px] h-[2px] bg-[#F5A31E]" />
                )}
              </Link>

              {/* First-level dropdown */}
              <ul className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 absolute left-0 top-full pt-2 z-50 m-0 list-none">
                <div className="bg-white rounded-[8px] shadow-[0_4px_16px_rgba(0,0,0,0.10)] border border-[#E8EDF1] py-[12px] min-w-[250px]">
                  {/* 2-Hour submenu */}
                  <li className="relative group/sub px-2">
                    <div className="flex items-center justify-between px-3 py-2 rounded-md text-[15px] font-semibold text-[#121212] hover:text-[#F5A31E] cursor-pointer">
                      <span>2-Hour Private Boat Tours</span>
                      <svg
                        className="w-3.5 h-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <ul className="invisible opacity-0 group-hover/sub:visible group-hover/sub:opacity-100 transition-all duration-150 absolute left-full top-0 pl-1 z-50 m-0 list-none">
                      <div className="bg-white rounded-[8px] shadow-[0_4px_16px_rgba(0,0,0,0.10)] border border-[#E8EDF1] py-[10px] min-w-[245px]">
                        <li className="px-2">
                          <Link
                            href="/tours/private-sunset-boat-tour-bangkok"
                            className="block px-3 py-2 text-[15px] font-semibold text-[#121212] hover:text-[#F5A31E]"
                          >
                            Sunset Boat Tour
                          </Link>
                        </li>
                        <li className="px-2">
                          <Link
                            href="/tours/two-hour-boat-tour-bangkok"
                            className="block px-3 py-2 text-[15px] font-semibold text-[#121212] hover:text-[#F5A31E]"
                          >
                            Standard Tour (Multiple Stops)
                          </Link>
                        </li>
                      </div>
                    </ul>
                  </li>

                  {/* 3-Hour submenu */}
                  <li className="relative group/sub3 px-2">
                    <div className="flex items-center justify-between px-3 py-2 rounded-md text-[15px] font-semibold text-[#121212] hover:text-[#F5A31E] cursor-pointer">
                      <span>3-Hour Private Boat Tours</span>
                      <svg
                        className="w-3.5 h-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <ul className="invisible opacity-0 group-hover/sub3:visible group-hover/sub3:opacity-100 transition-all duration-150 absolute left-full top-0 pl-1 z-50 m-0 list-none">
                      <div className="bg-white rounded-[8px] shadow-[0_4px_16px_rgba(0,0,0,0.10)] border border-[#E8EDF1] py-[10px] min-w-[245px]">
                        <li className="px-2">
                          <Link
                            href="/tours/three-hour-canal-boat-tour-weekends"
                            className="block px-3 py-2 text-[15px] font-semibold text-[#121212] hover:text-[#F5A31E]"
                          >
                            Floating Market Boat Tour
                          </Link>
                        </li>
                        <li className="px-2">
                          <Link
                            href="/tours/private-canal-temple-tour-bangkok"
                            className="block px-3 py-2 text-[15px] font-semibold text-[#121212] hover:text-[#F5A31E]"
                          >
                            Temple Boat Tour
                          </Link>
                        </li>
                        <li className="px-2">
                          <Link
                            href="/tours/three-hour-boat-tour-bangkok"
                            className="block px-3 py-2 text-[15px] font-semibold text-[#121212] hover:text-[#F5A31E]"
                          >
                            Standard Tour (Multiple Stops)
                          </Link>
                        </li>
                      </div>
                    </ul>
                  </li>

                  <li className="px-2">
                    <Link
                      href="/tours/four-hour-boat-tour-bangkok"
                      className="block px-3 py-2 text-[15px] font-semibold text-[#121212] hover:text-[#F5A31E]"
                    >
                      4-Hour Private Boat Tour
                    </Link>
                  </li>
                  <li className="px-2">
                    <Link
                      href="/boat-tours"
                      className="block px-3 py-2 text-[15px] font-semibold text-[#121212] hover:text-[#F5A31E]"
                    >
                      All boat tours
                    </Link>
                  </li>
                </div>
              </ul>
            </li>

            {/* About us */}
            <li className="relative">
              <Link
                href="/about-us"
                className={`relative inline-block py-2 text-[16px] font-semibold leading-[1.5] transition-colors ${
                  pathname === "/about-us"
                    ? "text-[#F5A31E]"
                    : "text-[#121212] hover:text-[#F5A31E]"
                }`}
              >
                About us
                {pathname === "/about-us" && (
                  <span className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-[29px] h-[2px] bg-[#F5A31E]" />
                )}
              </Link>
            </li>

            {/* FAQ */}
            <li className="relative">
              <Link
                href="/faq"
                className={`relative inline-block py-2 text-[16px] font-semibold leading-[1.5] transition-colors ${
                  pathname === "/faq"
                    ? "text-[#F5A31E]"
                    : "text-[#121212] hover:text-[#F5A31E]"
                }`}
              >
                FAQ
                {pathname === "/faq" && (
                  <span className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-[29px] h-[2px] bg-[#F5A31E]" />
                )}
              </Link>
            </li>

            {/* Giving back */}
            <li className="relative">
              <Link
                href="/giving-back"
                className={`relative inline-block py-2 text-[16px] font-semibold leading-[1.5] transition-colors ${
                  pathname === "/giving-back"
                    ? "text-[#F5A31E]"
                    : "text-[#121212] hover:text-[#F5A31E]"
                }`}
              >
                Giving back
                {pathname === "/giving-back" && (
                  <span className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-[29px] h-[2px] bg-[#F5A31E]" />
                )}
              </Link>
            </li>

            {/* Useful info dropdown */}
            <li className="relative group">
              <button
                type="button"
                className={`relative inline-flex items-center gap-1.5 py-2 text-[16px] font-semibold leading-[1.5] transition-colors cursor-pointer bg-transparent border-0 ${
                  isInfoActive
                    ? "text-[#F5A31E]"
                    : "text-[#121212] hover:text-[#F5A31E]"
                }`}
              >
                Useful info
                <svg
                  className="w-3.5 h-3.5 transition-transform group-hover:rotate-180"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
                {isInfoActive && (
                  <span className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-[29px] h-[2px] bg-[#F5A31E]" />
                )}
              </button>

              <ul className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 absolute right-0 top-full pt-2 z-50 m-0 list-none">
                <div className="bg-white rounded-[8px] shadow-[0_4px_16px_rgba(0,0,0,0.10)] border border-[#E8EDF1] py-[12px] min-w-[220px]">
                  <li className="px-2">
                    <Link
                      href="/gallery"
                      className="block px-3 py-2 text-[15px] font-semibold text-[#121212] hover:text-[#F5A31E]"
                    >
                      Gallery
                    </Link>
                  </li>
                  <li className="px-2">
                    <Link
                      href="/meeting-point"
                      className="block px-3 py-2 text-[15px] font-semibold text-[#121212] hover:text-[#F5A31E]"
                    >
                      Meeting point
                    </Link>
                  </li>
                  <li className="px-2">
                    <Link
                      href="/blog"
                      className="block px-3 py-2 text-[15px] font-semibold text-[#121212] hover:text-[#F5A31E]"
                    >
                      Our blog
                    </Link>
                  </li>
                  <li className="px-2">
                    <Link
                      href="/privacy-policy"
                      className="block px-3 py-2 text-[15px] font-semibold text-[#121212] hover:text-[#F5A31E]"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li className="px-2">
                    <Link
                      href="/terms-of-service"
                      className="block px-3 py-2 text-[15px] font-semibold text-[#121212] hover:text-[#F5A31E]"
                    >
                      Terms of Service
                    </Link>
                  </li>
                  <li className="px-2">
                    <a
                      href="tel:+66650595953"
                      className="block px-3 py-2 text-[15px] font-semibold text-[#121212] hover:text-[#F5A31E]"
                    >
                      Call Us
                    </a>
                  </li>
                </div>
              </ul>
            </li>
          </ul>
        </nav>

        {/* Right spacer matching Elementor 3-column centered menu balance on desktop */}
        <div className="hidden lg:block w-[70px]" aria-hidden="true" />

        {/* Mobile menu hamburger button */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-lg text-[#121212] hover:bg-[#F7F7F7] cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={closeMobile}
            aria-hidden="true"
          />
          <div className="fixed top-0 right-0 bottom-0 w-[300px] max-w-[85vw] bg-white shadow-2xl overflow-y-auto p-5 flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8EDF1]">
              <Link href="/" onClick={closeMobile}>
                <img
                  src="/images/uploads/2023/10/logo-bangkokbytheriver-1.png"
                  alt="Bangkok by the River"
                  className="w-[120px] h-auto"
                />
              </Link>
              <button
                type="button"
                onClick={closeMobile}
                aria-label="Close navigation menu"
                className="p-2 text-[#121212] hover:text-[#F5A31E] cursor-pointer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <ul className="mt-4 space-y-1 list-none p-0 m-0 text-[16px] font-semibold text-[#121212]">
              <li>
                <Link
                  href="/"
                  onClick={closeMobile}
                  className={`block py-2.5 px-2 rounded-md ${
                    isHome ? "text-[#F5A31E]" : "text-[#121212]"
                  }`}
                >
                  Home
                </Link>
              </li>

              {/* Mobile Our boat tours */}
              <li>
                <button
                  type="button"
                  onClick={() => setMobileToursOpen(!mobileToursOpen)}
                  className="w-full flex items-center justify-between py-2.5 px-2 text-left text-[16px] font-semibold text-[#121212] cursor-pointer"
                >
                  <span>Our boat tours</span>
                  <svg
                    className={`w-4 h-4 transition-transform ${
                      mobileToursOpen ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileToursOpen && (
                  <ul className="pl-3 space-y-1 list-none border-l-2 border-[#F2F4F4] ml-2">
                    <li>
                      <button
                        type="button"
                        onClick={() => setMobile2HrOpen(!mobile2HrOpen)}
                        className="w-full flex items-center justify-between py-2 px-2 text-[15px] font-semibold text-[#121212] cursor-pointer"
                      >
                        <span>2-Hour Private Boat Tours</span>
                        <svg
                          className={`w-3.5 h-3.5 transition-transform ${
                            mobile2HrOpen ? "rotate-180" : ""
                          }`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {mobile2HrOpen && (
                        <ul className="pl-3 space-y-1 list-none">
                          <li>
                            <Link
                              href="/tours/private-sunset-boat-tour-bangkok"
                              onClick={closeMobile}
                              className="block py-1.5 px-2 text-[14px] text-[#4F5E71] hover:text-[#F5A31E]"
                            >
                              Sunset Boat Tour
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/tours/two-hour-boat-tour-bangkok"
                              onClick={closeMobile}
                              className="block py-1.5 px-2 text-[14px] text-[#4F5E71] hover:text-[#F5A31E]"
                            >
                              Standard Tour (Multiple Stops)
                            </Link>
                          </li>
                        </ul>
                      )}
                    </li>

                    <li>
                      <button
                        type="button"
                        onClick={() => setMobile3HrOpen(!mobile3HrOpen)}
                        className="w-full flex items-center justify-between py-2 px-2 text-[15px] font-semibold text-[#121212] cursor-pointer"
                      >
                        <span>3-Hour Private Boat Tours</span>
                        <svg
                          className={`w-3.5 h-3.5 transition-transform ${
                            mobile3HrOpen ? "rotate-180" : ""
                          }`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {mobile3HrOpen && (
                        <ul className="pl-3 space-y-1 list-none">
                          <li>
                            <Link
                              href="/tours/three-hour-canal-boat-tour-weekends"
                              onClick={closeMobile}
                              className="block py-1.5 px-2 text-[14px] text-[#4F5E71] hover:text-[#F5A31E]"
                            >
                              Floating Market Boat Tour
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/tours/private-canal-temple-tour-bangkok"
                              onClick={closeMobile}
                              className="block py-1.5 px-2 text-[14px] text-[#4F5E71] hover:text-[#F5A31E]"
                            >
                              Temple Boat Tour
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/tours/three-hour-boat-tour-bangkok"
                              onClick={closeMobile}
                              className="block py-1.5 px-2 text-[14px] text-[#4F5E71] hover:text-[#F5A31E]"
                            >
                              Standard Tour (Multiple Stops)
                            </Link>
                          </li>
                        </ul>
                      )}
                    </li>

                    <li>
                      <Link
                        href="/tours/four-hour-boat-tour-bangkok"
                        onClick={closeMobile}
                        className="block py-2 px-2 text-[15px] text-[#121212] hover:text-[#F5A31E]"
                      >
                        4-Hour Private Boat Tour
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/boat-tours"
                        onClick={closeMobile}
                        className="block py-2 px-2 text-[15px] text-[#F5A31E]"
                      >
                        All boat tours
                      </Link>
                    </li>
                  </ul>
                )}
              </li>

              <li>
                <Link
                  href="/about-us"
                  onClick={closeMobile}
                  className="block py-2.5 px-2 text-[#121212] hover:text-[#F5A31E]"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  onClick={closeMobile}
                  className="block py-2.5 px-2 text-[#121212] hover:text-[#F5A31E]"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/giving-back"
                  onClick={closeMobile}
                  className="block py-2.5 px-2 text-[#121212] hover:text-[#F5A31E]"
                >
                  Giving back
                </Link>
              </li>

              {/* Mobile Useful info */}
              <li>
                <button
                  type="button"
                  onClick={() => setMobileInfoOpen(!mobileInfoOpen)}
                  className="w-full flex items-center justify-between py-2.5 px-2 text-left text-[16px] font-semibold text-[#121212] cursor-pointer"
                >
                  <span>Useful info</span>
                  <svg
                    className={`w-4 h-4 transition-transform ${
                      mobileInfoOpen ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileInfoOpen && (
                  <ul className="pl-3 space-y-1 list-none border-l-2 border-[#F2F4F4] ml-2">
                    <li>
                      <Link
                        href="/gallery"
                        onClick={closeMobile}
                        className="block py-2 px-2 text-[15px] text-[#4F5E71] hover:text-[#F5A31E]"
                      >
                        Gallery
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/meeting-point"
                        onClick={closeMobile}
                        className="block py-2 px-2 text-[15px] text-[#4F5E71] hover:text-[#F5A31E]"
                      >
                        Meeting point
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/blog"
                        onClick={closeMobile}
                        className="block py-2 px-2 text-[15px] text-[#4F5E71] hover:text-[#F5A31E]"
                      >
                        Our blog
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/privacy-policy"
                        onClick={closeMobile}
                        className="block py-2 px-2 text-[15px] text-[#4F5E71] hover:text-[#F5A31E]"
                      >
                        Privacy Policy
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/terms-of-service"
                        onClick={closeMobile}
                        className="block py-2 px-2 text-[15px] text-[#4F5E71] hover:text-[#F5A31E]"
                      >
                        Terms of Service
                      </Link>
                    </li>
                    <li>
                      <a
                        href="tel:+66650595953"
                        onClick={closeMobile}
                        className="block py-2 px-2 text-[15px] text-[#4F5E71] hover:text-[#F5A31E]"
                      >
                        Call Us
                      </a>
                    </li>
                  </ul>
                )}
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
