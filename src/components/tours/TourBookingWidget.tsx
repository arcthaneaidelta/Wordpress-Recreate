"use client";

import React, { useMemo, useState } from "react";
import type { TourData } from "@/data/tours";

export function TourBookingWidget({ tour }: { tour: TourData }) {
  const [activeTab, setActiveTab] = useState<"booking" | "inquiry">("booking");

  // Customer info state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bookingDate, setBookingDate] = useState("");

  // Dynamic variation selections keyed by variation index
  const [selections, setSelections] = useState<Record<number, string>>(() => {
    const initial: Record<number, string> = {};
    tour.variations.forEach((v, idx) => {
      if (v.type === "radio" && v.options.length > 0) {
        initial[idx] = v.options[0].id;
      } else {
        initial[idx] = "";
      }
    });
    return initial;
  });

  const [bookingErrors, setBookingErrors] = useState<string[]>([]);
  const [demoBookingConfirmed, setDemoBookingConfirmed] = useState(false);

  // Inquiry state
  const [inqName, setInqName] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [inqMessage, setInqMessage] = useState("");
  const [inqError, setInqError] = useState("");
  const [inqSent, setInqSent] = useState(false);

  // Calculate supplements & total price dynamically from tour configuration
  const pricingSummary = useMemo(() => {
    let supplementsTotal = 0;
    const items: { label: string; optionLabel: string; price: number }[] = [];

    tour.variations.forEach((v, idx) => {
      const selectedId = selections[idx];
      if (!selectedId) return;
      const opt = v.options.find((o) => o.id === selectedId);
      if (opt) {
        items.push({
          label: v.label,
          optionLabel: opt.label,
          price: v.setPrice ? opt.price : 0,
        });
        if (v.setPrice) {
          supplementsTotal += opt.price;
        }
      }
    });

    return {
      base: tour.baseTicketPrice,
      supplements: supplementsTotal,
      total: tour.baseTicketPrice + supplementsTotal,
      items,
    };
  }, [selections, tour.baseTicketPrice, tour.variations]);

  // Check if user selected 5-8 people AND Thai flatboat (max 6 people)
  const boatCapacityNotice = useMemo(() => {
    const groupItem = pricingSummary.items.find((i) =>
      i.label.toLowerCase().includes("group")
    );
    const boatItem = pricingSummary.items.find((i) =>
      i.label.toLowerCase().includes("boat")
    );
    if (
      groupItem?.optionLabel.includes("5-8") &&
      boatItem?.optionLabel.toLowerCase().includes("flatboat")
    ) {
      return "Note: Thai flatboat accommodates a maximum of 6 passengers. For 7–8 passengers, please select Longtail boat (max 8 people).";
    }
    return null;
  }, [pricingSummary.items]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: string[] = [];

    if (!firstName.trim()) errs.push("First name is required.");
    if (!lastName.trim()) errs.push("Last name is required.");
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.push("A valid email address is required.");
    }
    if (!phone.trim()) errs.push("Phone number is required.");
    if (!bookingDate) errs.push("Please select a booking date.");

    tour.variations.forEach((v, idx) => {
      if (v.required && !selections[idx]) {
        errs.push(`Please select ${v.label}.`);
      }
    });

    if (bookingDate) {
      const formatted = bookingDate.replace(/-/g, "/");
      if (tour.disabledDates.includes(formatted)) {
        errs.push("The selected date is unavailable. Please choose another date.");
      }
      if (tour.slug === "three-hour-canal-boat-tour-weekends") {
        const d = new Date(bookingDate + "T00:00:00");
        const day = d.getDay();
        if (day !== 0 && day !== 6) {
          errs.push("The Weekend Floating Market Tour operates on Saturdays and Sundays only.");
        }
      }
    }

    setBookingErrors(errs);
    if (errs.length === 0) {
      setDemoBookingConfirmed(true);
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inqName.trim() || !inqEmail.trim()) {
      setInqError("Please enter your name and a valid email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inqEmail.trim())) {
      setInqError("Please enter a valid email address.");
      return;
    }
    setInqError("");
    setInqSent(true);
  };

  return (
    <div className="bg-white border border-[#E8EDF1] rounded-[16px] shadow-[0px_6px_24px_rgba(0,0,0,0.06)] p-6 sticky top-6">
      {/* Top Price Header */}
      <div className="mb-5 pb-4 border-b border-[#E8EDF1]">
        <p className="m-0 flex items-baseline gap-2 flex-wrap">
          <span className="text-[15px] font-medium text-[#4F5E71]">From</span>
          {tour.regularPrice && (
            <del className="text-[18px] font-bold text-[#AAAFB6] line-through">
              ฿{tour.regularPrice}
            </del>
          )}
          <span className="text-[28px] font-bold text-[#121212]">฿{tour.salePrice}</span>
          <span className="text-[14px] font-medium text-[#4F5E71]">/ Group</span>
        </p>
      </div>

      {/* Booking / Inquiry Tabs */}
      <div className="grid grid-cols-2 rounded-[10px] bg-[#F2F4F4] p-1 mb-5" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "booking"}
          onClick={() => setActiveTab("booking")}
          className={`py-2.5 px-3 rounded-[8px] text-[15px] font-semibold transition-colors cursor-pointer border-0 ${
            activeTab === "booking"
              ? "bg-white text-[#121212] shadow-xs"
              : "bg-transparent text-[#4F5E71] hover:text-[#121212]"
          }`}
        >
          Booking
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "inquiry"}
          onClick={() => setActiveTab("inquiry")}
          className={`py-2.5 px-3 rounded-[8px] text-[15px] font-semibold transition-colors cursor-pointer border-0 ${
            activeTab === "inquiry"
              ? "bg-white text-[#121212] shadow-xs"
              : "bg-transparent text-[#4F5E71] hover:text-[#121212]"
          }`}
        >
          Inquiry
        </button>
      </div>

      {activeTab === "booking" ? (
        demoBookingConfirmed ? (
          <div className="bg-[#F9F8F6] border border-[#E8EDF1] rounded-[12px] p-5">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-8 h-8 rounded-full bg-[#69A65D] text-white flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <div>
                <h4 className="text-[18px] font-bold text-[#121212] m-0">
                  Demo Booking Summary
                </h4>
                <span className="text-[12px] font-semibold text-[#69A65D] uppercase tracking-wider">
                  Demonstration Mode — No Payment Charged
                </span>
              </div>
            </div>

            <div className="space-y-2 text-[14px] text-[#4F5E71] border-t border-b border-[#E8EDF1] py-3 my-3">
              <div className="flex justify-between gap-2">
                <span className="font-semibold text-[#121212]">Tour:</span>
                <span className="text-right">{tour.title}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="font-semibold text-[#121212]">Guest:</span>
                <span>
                  {firstName} {lastName}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="font-semibold text-[#121212]">Contact:</span>
                <span>{email}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="font-semibold text-[#121212]">Phone:</span>
                <span>{phone}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="font-semibold text-[#121212]">Date:</span>
                <span>{bookingDate}</span>
              </div>
              {pricingSummary.items.map((it) => (
                <div key={it.label} className="flex justify-between gap-2">
                  <span className="font-semibold text-[#121212] capitalize">{it.label}:</span>
                  <span className="text-right">
                    {it.optionLabel}
                    {it.price > 0 ? ` (+฿${it.price})` : ""}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[18px] font-bold text-[#121212] mb-4">
              <span>Total</span>
              <span>฿{pricingSummary.total.toLocaleString()}</span>
            </div>

            <button
              type="button"
              onClick={() => setDemoBookingConfirmed(false)}
              className="w-full py-3 px-4 rounded-full bg-[#F5A31E] hover:bg-[#ed9d1c] text-white text-[15px] font-semibold cursor-pointer border-0 transition-colors"
            >
              Modify selections
            </button>
          </div>
        ) : (
          <form onSubmit={handleBookingSubmit} noValidate>
            <h4 className="text-[18px] font-bold text-[#121212] m-0 mb-3.5">Book the tour</h4>

            {/* Customer Information Fields */}
            <div className="space-y-3 mb-4">
              <input
                type="text"
                name="first_name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First name"
                aria-label="First name"
                className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#E8EDF1] bg-white text-[15px] text-[#121212] placeholder-[#AAAFB6] outline-none focus:border-[#F5A31E]"
              />
              <input
                type="text"
                name="last_name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last name"
                aria-label="Last name"
                className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#E8EDF1] bg-white text-[15px] text-[#121212] placeholder-[#AAAFB6] outline-none focus:border-[#F5A31E]"
              />
              <input
                type="email"
                name="email_tour"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                aria-label="Email"
                className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#E8EDF1] bg-white text-[15px] text-[#121212] placeholder-[#AAAFB6] outline-none focus:border-[#F5A31E]"
              />
              <input
                type="tel"
                name="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone"
                aria-label="Phone"
                className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#E8EDF1] bg-white text-[15px] text-[#121212] placeholder-[#AAAFB6] outline-none focus:border-[#F5A31E]"
              />
              <div>
                <label
                  htmlFor="date_book"
                  className="block text-[13px] font-semibold text-[#4F5E71] mb-1"
                >
                  Date Book
                </label>
                <input
                  id="date_book"
                  type="date"
                  name="date_book"
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#E8EDF1] bg-white text-[15px] text-[#121212] outline-none focus:border-[#F5A31E]"
                />
              </div>
            </div>

            {/* Dynamic Variations (Time, Group size, Type of boat, Certified guide) */}
            <div className="space-y-4">
              {tour.variations.map((variation, vIdx) => (
                <div key={variation.label} className="pt-2 border-t border-[#F2F4F4]">
                  <p className="text-[15px] font-bold text-[#121212] m-0 mb-2 capitalize">
                    {variation.label}
                  </p>

                  {variation.type === "select" ? (
                    <select
                      value={selections[vIdx] || ""}
                      onChange={(e) =>
                        setSelections((prev) => ({ ...prev, [vIdx]: e.target.value }))
                      }
                      aria-label={variation.label}
                      className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#E8EDF1] bg-white text-[15px] text-[#121212] outline-none focus:border-[#F5A31E]"
                    >
                      <option value="">Choose {variation.label}</option>
                      {variation.options.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <div className="space-y-2">
                      {variation.options.map((opt) => {
                        const checked = selections[vIdx] === opt.id;
                        return (
                          <label
                            key={opt.id}
                            className="flex items-center gap-2.5 text-[15px] text-[#4F5E71] cursor-pointer select-none"
                          >
                            <input
                              type="radio"
                              name={`variation-${vIdx}`}
                              value={opt.id}
                              checked={checked}
                              onChange={() =>
                                setSelections((prev) => ({ ...prev, [vIdx]: opt.id }))
                              }
                              className="w-4 h-4 accent-[#F5A31E] cursor-pointer"
                            />
                            <span className={checked ? "text-[#121212] font-semibold" : ""}>
                              {opt.label}
                              {variation.setPrice && (
                                <span> (฿{opt.price})</span>
                              )}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {boatCapacityNotice && (
              <div className="mt-3 p-2.5 rounded-[8px] bg-[#FFF8EC] border border-[#F5A31E]/40 text-[13px] text-[#7A4F06]">
                {boatCapacityNotice}
              </div>
            )}

            {/* Pricing Breakdown + Total */}
            <div className="mt-[24px] pt-4 border-t border-[#E8EDF1] space-y-1.5">
              <div className="flex items-center justify-between text-[14px] text-[#4F5E71]">
                <span>Base private group price</span>
                <span className="font-semibold text-[#121212]">฿{pricingSummary.base}</span>
              </div>
              {pricingSummary.items
                .filter((it) => it.price > 0)
                .map((it) => (
                  <div
                    key={it.label}
                    className="flex items-center justify-between text-[14px] text-[#4F5E71]"
                  >
                    <span>{it.optionLabel}</span>
                    <span className="font-semibold text-[#121212]">+฿{it.price}</span>
                  </div>
                ))}
              <div className="pt-2 flex items-center justify-between text-[18px] font-bold text-[#121212]">
                <span>Total =</span>
                <span>฿{pricingSummary.total}</span>
              </div>
            </div>

            {bookingErrors.length > 0 && (
              <div className="mt-3 p-3 rounded-[8px] bg-[#FEF2F2] border border-[#FECACA] text-[13px] text-[#B91C1C]">
                <ul className="m-0 pl-4 space-y-0.5">
                  {bookingErrors.map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                </ul>
              </div>
            )}

            <button
              type="submit"
              className="mt-5 w-full py-3.5 px-6 rounded-full bg-[#F5A31E] hover:bg-[#ed9d1c] text-white text-[16px] font-semibold transition-colors cursor-pointer border-0"
            >
              Booking now
            </button>
          </form>
        )
      ) : /* Inquiry Tab */
      inqSent ? (
        <div className="bg-[#F9F8F6] border border-[#E8EDF1] rounded-[12px] p-5 text-center">
          <h4 className="text-[18px] font-bold text-[#121212] m-0 mb-2">Enquiry Received</h4>
          <p className="text-[14px] text-[#4F5E71] m-0 mb-4">
            Thank you! In demonstration mode no email was sent to the live business inbox.
          </p>
          <button
            type="button"
            onClick={() => {
              setInqSent(false);
              setInqName("");
              setInqEmail("");
              setInqMessage("");
            }}
            className="text-[14px] font-semibold text-[#F5A31E] hover:underline bg-transparent border-0 cursor-pointer"
          >
            Send another enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleInquirySubmit} noValidate className="space-y-3">
          <p className="text-[15px] font-medium text-[#4F5E71] m-0 mb-2">
            Fill up the form below to tell us what you&apos;re looking for
          </p>
          <input
            type="text"
            value={inqName}
            onChange={(e) => setInqName(e.target.value)}
            placeholder="Your name*"
            className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#E8EDF1] bg-white text-[15px] text-[#121212] placeholder-[#AAAFB6] outline-none focus:border-[#F5A31E]"
          />
          <input
            type="email"
            value={inqEmail}
            onChange={(e) => setInqEmail(e.target.value)}
            placeholder="Email*"
            className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#E8EDF1] bg-white text-[15px] text-[#121212] placeholder-[#AAAFB6] outline-none focus:border-[#F5A31E]"
          />
          <textarea
            rows={5}
            value={inqMessage}
            onChange={(e) => setInqMessage(e.target.value)}
            placeholder="Message"
            className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#E8EDF1] bg-white text-[15px] text-[#121212] placeholder-[#AAAFB6] outline-none focus:border-[#F5A31E] resize-y"
          />
          {inqError && <p className="text-[13px] text-[#cf2e2e] m-0">{inqError}</p>}
          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-full bg-[#F5A31E] hover:bg-[#ed9d1c] text-white text-[16px] font-semibold transition-colors cursor-pointer border-0"
          >
            Send Enquiry
          </button>
        </form>
      )}
    </div>
  );
}
