"use client";

import React, { useState } from "react";

export function ContactFormSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; message?: string } = {};

    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!message.trim()) nextErrors.message = "Please tell us how we can help you.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="bg-[#F7F7F7] pt-[70px] md:pt-[90px] pb-[90px] md:pb-[115px]">
      <div className="site-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20 items-start">
          {/* Left column */}
          <div className="md:pl-[30px] lg:pl-[50px]">
            <h2 className="text-[34px] md:text-[40px] font-bold leading-[1.25] text-[#121212] m-0 mb-[20px]">
              Do you need help? <br />
              Reach out anytime
            </h2>
            <div className="space-y-4 text-[16px] font-medium leading-[1.5] text-[#4F5E71]">
              <p className="m-0">
                We&apos;re here to help with any questions, feedback, or inquiries you may have.
                Whether you&apos;re looking for more information about our services or need
                assistance with booking a tour, we’d love to hear from you! Please fill out the
                form, and one of our team members will get back to you as soon as possible.
              </p>
              <p className="m-0">
                Our goal is to provide you with the best possible experience, and your input is
                valuable to us. We strive to respond to all messages within 24 hours on business
                days. If your matter is urgent, please don’t hesitate to call us directly
              </p>
            </div>
          </div>

          {/* Right column: Contact Form */}
          <div className="md:pr-[13px] lg:pl-[30px]">
            {submitted ? (
              <div className="bg-white rounded-[12px] p-8 shadow-sm border border-[#E8EDF1]">
                <div className="w-12 h-12 rounded-full bg-[#69A65D]/15 text-[#69A65D] flex items-center justify-center mb-4">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-[22px] font-bold text-[#121212] m-0 mb-2">
                  Thank you for your message!
                </h3>
                <p className="text-[15px] text-[#4F5E71] m-0 mb-5 leading-[1.5]">
                  Your inquiry has been received in demonstration mode (no live production email
                  was dispatched). On the production site, our team responds within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="text-[15px] font-semibold text-[#F5A31E] hover:underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-[18px]">
                <div>
                  <label
                    htmlFor="name-cr"
                    className="block text-[15px] font-medium text-[#4F5E71] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="name-cr"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-[16px] py-[12px] rounded-[8px] bg-white text-[#121212] placeholder-[#AAAFB6] text-[16px] border-0 outline-none focus:ring-2 focus:ring-[#F5A31E]"
                  />
                  {errors.name && (
                    <p className="text-[13px] text-[#cf2e2e] mt-1 mb-0">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email-cr"
                    className="block text-[15px] font-medium text-[#4F5E71] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="email-cr"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="hello@email.com"
                    className="w-full px-[16px] py-[12px] rounded-[8px] bg-white text-[#121212] placeholder-[#AAAFB6] text-[16px] border-0 outline-none focus:ring-2 focus:ring-[#F5A31E]"
                  />
                  {errors.email && (
                    <p className="text-[13px] text-[#cf2e2e] mt-1 mb-0">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="textarea-cr"
                    className="block text-[15px] font-medium text-[#4F5E71] mb-1.5"
                  >
                    How can we help?
                  </label>
                  <textarea
                    id="textarea-cr"
                    rows={7}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how we can help you"
                    className="w-full px-[16px] py-[12px] rounded-[8px] bg-white text-[#121212] placeholder-[#AAAFB6] text-[16px] border-0 outline-none focus:ring-2 focus:ring-[#F5A31E] resize-y"
                  />
                  {errors.message && (
                    <p className="text-[13px] text-[#cf2e2e] mt-1 mb-0">{errors.message}</p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full py-[15px] px-[40px] rounded-full bg-[#F5A31E] hover:bg-[#ed9d1c] text-white text-[16px] font-semibold leading-[22.4px] transition-colors cursor-pointer border-0"
                  >
                    Send
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
