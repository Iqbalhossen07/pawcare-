"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FAQ_ITEMS } from "@/data/mockData";

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f1e6]">
      <Navbar />

      <main className="mx-auto w-full max-w-[1341px] flex-1 px-4 sm:px-6 py-8 space-y-10">
        {/* Top Hero + Contact Cards */}
        <section className="rounded-[16px] bg-[#eaf0e7] px-6 py-10 sm:px-14 text-center">
          <h1 className="text-[32px] sm:text-[42px] font-semibold">
            <span className="text-[#234b36]">Reach</span>{" "}
            <span className="text-black">&amp; Get in Touch With Us!</span>
          </h1>
          <p className="mt-2 font-[var(--font-inter)] text-[16px] text-[#555]">
            Have questions or need assistance? We&apos;re here to help. Reach out to
            us and let&apos;s make a difference together.
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7 justify-items-center">
            <div className="w-full max-w-[340px] h-[180px] rounded-[16px] bg-white p-6 shadow-[0px_4px_16px_rgba(47,81,56,0.2)] flex flex-col items-center justify-center">
              <img src="/assets/6d05c.svg" alt="" className="h-[33px] w-[38px]" />
              <h2 className="mt-3 text-[20px] font-semibold text-[#2f5138]">
                Email Us
              </h2>
              <p className="mt-1 text-[14px] text-[#667568]">cipher@gmail.com</p>
            </div>

            <div className="w-full max-w-[340px] h-[180px] rounded-[16px] bg-white p-6 shadow-[0px_4px_16px_rgba(47,81,56,0.2)] flex flex-col items-center justify-center">
              <img src="/assets/ff72b.svg" alt="" className="size-[33px]" />
              <h2 className="mt-3 text-[20px] font-semibold text-[#2f5138]">
                Call Us
              </h2>
              <p className="mt-1 text-[14px] text-[#667568]">+8801823851524</p>
            </div>

            <div className="w-full max-w-[340px] h-[180px] rounded-[16px] bg-white p-6 shadow-[0px_4px_16px_rgba(47,81,56,0.2)] flex flex-col items-center justify-center">
              <img src="/assets/890da.svg" alt="" className="size-[35px]" />
              <h2 className="mt-3 text-[20px] font-semibold text-[#2f5138]">
                Our Location
              </h2>
              <p className="mt-1 text-[14px] text-[#667568]">Dhaka, Bangladesh</p>
            </div>
          </div>
        </section>

        {/* Send Us a Message Card */}
        <section className="mx-auto max-w-[901px] rounded-[16px] border border-[#d9ded6] bg-white p-6 sm:p-12">
          {sent ? (
            <div className="py-10 text-center space-y-4">
              <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#eaf0e7] text-2xl text-[#234b36]">
                ✓
              </div>
              <h2 className="text-[24px] font-semibold text-[#234b36]">
                Message Sent Successfully!
              </h2>
              <p className="text-[15px] text-[#666]">
                We&apos;ve received your inquiry and will review your message and
                contact you soon.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="h-[44px] rounded-[10px] bg-[#234b36] px-8 text-sm font-bold text-white cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h2 className="text-[24px] font-semibold text-[#234b36]">
                Send Us a Message
              </h2>
              <p className="mt-1 font-[var(--font-inter)] text-[15px] text-[#666]">
                Have a question or want to get involved? We&apos;d love to hear from
                you.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[18px] font-medium text-black mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    className="h-[50px] w-full rounded-[10px] border border-[#a8bda5] bg-white px-4 text-[13px] text-black shadow-[0px_0px_4px_rgba(0,0,0,0.2)] outline-none focus:border-[#234b36]"
                  />
                </div>
                <div>
                  <label className="block text-[18px] font-medium text-black mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Enter your phone number"
                    className="h-[50px] w-full rounded-[10px] border border-[#a8bda5] bg-white px-4 text-[13px] text-black shadow-[0px_0px_4px_rgba(0,0,0,0.2)] outline-none focus:border-[#234b36]"
                  />
                </div>
                <div>
                  <label className="block text-[18px] font-medium text-black mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Enter your Email"
                    className="h-[50px] w-full rounded-[10px] border border-[#a8bda5] bg-white px-4 text-[13px] text-black shadow-[0px_0px_4px_rgba(0,0,0,0.2)] outline-none focus:border-[#234b36]"
                  />
                </div>
                <div>
                  <label className="block text-[18px] font-medium text-black mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your Subject"
                    className="h-[50px] w-full rounded-[10px] border border-[#a8bda5] bg-white px-4 text-[13px] text-black shadow-[0px_0px_4px_rgba(0,0,0,0.2)] outline-none focus:border-[#234b36]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="block text-[18px] font-medium text-black mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Write your message here..."
                  className="w-full rounded-[10px] border border-[#a8bda5] bg-white px-4 py-3 text-[13px] text-black shadow-[0px_0px_4px_rgba(0,0,0,0.2)] outline-none focus:border-[#234b36]"
                />
              </div>

              <div className="mt-7 flex flex-col items-center gap-2.5">
                <button
                  type="submit"
                  className="h-[45px] w-full max-w-[304px] rounded-[10px] bg-[#234b36] text-[14px] font-bold text-white shadow-[0px_0px_4px_rgba(0,0,0,0.25)] hover:bg-[#174638] transition-colors cursor-pointer"
                >
                  Send Message
                </button>
                <p className="font-[var(--font-inter)] text-[13px] font-bold text-[#777]">
                  We&apos;ll review your message and contact you soon.
                </p>
              </div>
            </form>
          )}
        </section>

        {/* Frequently Asked Questions */}
        <section className="mx-auto max-w-[1200px] rounded-[16px] bg-[#eaf0e7] p-6 sm:p-12">
          <div className="text-center">
            <h2 className="text-[32px] sm:text-[42px] font-semibold text-[#234b36]">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-[16px] font-semibold text-[#666]">
              Find answers to some common questions about AnimalCare
            </p>
          </div>

          <div className="mt-8 space-y-5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-[16px] border border-[#e5e5e5] bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="text-[16px] font-medium text-[#174638]">
                      {item.q}
                    </span>
                    <img
                      src="/assets/815f6.svg"
                      alt=""
                      className={`size-[26px] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-[14px] leading-relaxed text-[#555] border-t border-[#f5f1e6] pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
