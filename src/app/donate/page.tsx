"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PRESET_AMOUNTS = [50, 100, 500, 1000];

export default function DonationPage() {
  const [donationType, setDonationType] = useState<"One-Time" | "Monthly">("One-Time");
  const [selectedAmount, setSelectedAmount] = useState<number>(500);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [receipt, setReceipt] = useState<{
    id: string;
    amount: number;
    type: string;
    date: string;
  } | null>(null);

  const activeAmount = customAmount ? Number(customAmount) || 0 : selectedAmount;

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeAmount <= 0) return;
    setReceipt({
      id: `DN-${Math.floor(100 + Math.random() * 899)}`,
      amount: activeAmount,
      type: donationType,
      date: "05 Dec 2026",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f1e6]">
      <Navbar />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 sm:px-6 lg:px-[88px] py-10 space-y-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <div className="relative flex h-[54px] w-[65px] items-center justify-center">
            <img src="/assets/4f8d6.svg" alt="" className="size-full" />
            <img
              src="/assets/46bc1.svg"
              alt="Donate Heart"
              className="absolute size-[28px]"
            />
          </div>
          <h1 className="mt-3 text-[32px] sm:text-[36px] font-bold text-black">
            Every Donation Makes a Difference
          </h1>
          <p className="mt-3 max-w-[879px] text-[18px] sm:text-[20px] font-medium text-[#999]">
            Your kindness can save lives. Support our mission by helping injured,
            abandoned, and vulnerable animals receive the medical care, rescue,
            and rehabilitation they deserve.
          </p>
        </div>

        {/* Main Donation Card */}
        <div className="rounded-[10px] border border-[#eaf0e7] bg-white p-6 sm:p-12 shadow-[0px_4px_4px_rgba(0,0,0,0.2)]">
          {receipt ? (
            <div className="py-10 text-center space-y-4">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#cdf3d0] text-2xl font-bold text-[#174638]">
                ✓
              </div>
              <h2 className="text-[28px] font-bold text-[#174638]">
                Thank You for Your {receipt.type} Donation!
              </h2>
              <p className="text-[16px] text-[#555]">
                Receipt <span className="font-semibold text-black">{receipt.id}</span> •{" "}
                <span className="font-bold text-[#174638]">৳{receipt.amount.toLocaleString()}</span> •{" "}
                {receipt.date}
              </p>
              <button
                type="button"
                onClick={() => setReceipt(null)}
                className="mt-4 h-[48px] rounded-[24px] bg-[#234b36] px-8 text-[16px] font-semibold text-white hover:bg-[#174638] cursor-pointer"
              >
                Make Another Donation
              </button>
            </div>
          ) : (
            <form onSubmit={handleDonate} className="space-y-7">
              {/* Donation Type */}
              <div>
                <h2 className="text-[20px] font-medium text-black mb-3">
                  Donation Type
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {(["One-Time", "Monthly"] as const).map((type) => {
                    const active = donationType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setDonationType(type)}
                        className={`h-[54px] rounded-[10px] border text-[17px] transition-colors cursor-pointer ${
                          active
                            ? "border-[#234b36] bg-[#eaf0e7] font-semibold text-[#174638]"
                            : "border-[#a8bda5] bg-white font-light text-black hover:bg-[#f8f6ef]"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Select Amount */}
              <div>
                <h2 className="text-[20px] font-medium text-black mb-3">
                  Select Amount
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                  {PRESET_AMOUNTS.map((amt) => {
                    const active = !customAmount && selectedAmount === amt;
                    return (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => {
                          setSelectedAmount(amt);
                          setCustomAmount("");
                        }}
                        className={`h-[54px] rounded-[10px] border text-[17px] transition-colors cursor-pointer ${
                          active
                            ? "border-[#234b36] bg-[#eaf0e7] font-semibold text-[#174638]"
                            : "border-[#a8bda5] bg-white font-light text-black hover:bg-[#f8f6ef]"
                        }`}
                      >
                        ৳{amt.toLocaleString()}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Amount */}
              <div>
                <h2 className="text-[20px] font-medium text-black mb-3">
                  Custom Amount
                </h2>
                <div className="relative flex h-[54px] items-center rounded-[10px] border border-[#a8bda5] bg-white px-5">
                  <span className="text-[17px] font-light text-black mr-2">৳</span>
                  <input
                    type="number"
                    min="10"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="Enter Custom Amount"
                    className="w-full text-[17px] font-light text-black outline-none placeholder:text-[#667568]"
                  />
                </div>
              </div>

              {/* Donate CTA */}
              <button
                type="submit"
                className="h-[74px] w-full rounded-[30px] bg-[#234b36] text-[20px] font-semibold text-white shadow-[0px_4px_4px_rgba(0,0,0,0.25)] hover:bg-[#174638] transition-colors cursor-pointer"
              >
                Donate ৳{activeAmount.toLocaleString()} ({donationType})
              </button>

              <p className="text-center text-[18px] font-extralight text-black">
                Your donation is secure and easy to make. We accept multiple
                payment methods for your convenience.
              </p>
            </form>
          )}
        </div>

        {/* 3 Trust Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-4">
          <div className="border border-[#eaf0e7] bg-white p-7 shadow-[0px_4px_4px_rgba(0,0,0,0.2)] space-y-3">
            <h3 className="text-[20px] font-bold text-black">100% Transparent</h3>
            <p className="text-[13px] leading-relaxed text-black">
              Every donation is carefully recorded. We ensure your contribution
              supports animal rescue, medical treatment, and rehabilitation.
            </p>
          </div>
          <div className="border border-[#eaf0e7] bg-white p-7 shadow-[0px_4px_4px_rgba(0,0,0,0.2)] space-y-3">
            <h3 className="text-[20px] font-bold text-black">Donation Receipt</h3>
            <p className="text-[13px] leading-relaxed text-black">
              Receive a confirmation of your donation for your personal records.
            </p>
          </div>
          <div className="border border-[#eaf0e7] bg-white p-7 shadow-[0px_4px_4px_rgba(0,0,0,0.2)] space-y-3">
            <h3 className="text-[20px] font-bold text-black">Secure Donation</h3>
            <p className="text-[13px] leading-relaxed text-black">
              Your donation information is handled with care to ensure a safe
              and secure contribution.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
