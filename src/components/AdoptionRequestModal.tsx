"use client";

import { useState } from "react";
import type { Pet } from "@/data/mockData";

interface AdoptionRequestModalProps {
  pet: Pet | null;
  onClose: () => void;
}

export default function AdoptionRequestModal({
  pet,
  onClose,
}: AdoptionRequestModalProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [reason, setReason] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!pet) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[901px] rounded-[16px] border border-[#d9ded6] bg-white p-6 sm:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 rounded-full p-2 text-[#667568] hover:bg-[#eaf0e7] hover:text-[#174638] cursor-pointer"
        >
          ✕
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#eaf0e7] text-3xl text-[#234b36]">
              ✓
            </div>
            <h3 className="text-[26px] font-semibold text-[#234b36]">
              Adoption Request Submitted!
            </h3>
            <p className="mx-auto max-w-md text-[15px] text-[#666]">
              Thank you, <span className="font-semibold text-[#174638]">{fullName || "friend"}</span>! Your application to adopt{" "}
              <span className="font-semibold text-[#174638]">{pet.name}</span> has been received. We&apos;ll review your application and contact you soon.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 h-[45px] rounded-[10px] bg-[#234b36] px-8 text-[14px] font-bold text-white hover:bg-[#174638] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h2 className="text-[24px] font-semibold text-[#234b36]">
              Adoption Request {pet.name ? `— ${pet.name}` : ""}
            </h2>
            <p className="mt-1.5 font-[var(--font-inter)] text-[15px] text-[#666]">
              Please fill out the form below to apply for adopting this lovely pet.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-[18px] font-medium text-black mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name"
                  className="h-[50px] w-full rounded-[10px] border border-[#a8bda5] bg-white px-4 text-[14px] text-black shadow-[0px_0px_4px_rgba(0,0,0,0.2)] outline-none focus:border-[#234b36] placeholder:text-[#999]"
                />
              </div>

              <div>
                <label className="block text-[18px] font-medium text-black mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your phone number"
                  className="h-[50px] w-full rounded-[10px] border border-[#a8bda5] bg-white px-4 text-[14px] text-black shadow-[0px_0px_4px_rgba(0,0,0,0.2)] outline-none focus:border-[#234b36] placeholder:text-[#999]"
                />
              </div>

              <div>
                <label className="block text-[18px] font-medium text-black mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your Email"
                  className="h-[50px] w-full rounded-[10px] border border-[#a8bda5] bg-white px-4 text-[14px] text-black shadow-[0px_0px_4px_rgba(0,0,0,0.2)] outline-none focus:border-[#234b36] placeholder:text-[#999]"
                />
              </div>

              <div>
                <label className="block text-[18px] font-medium text-black mb-2">
                  Address
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter your Address"
                  className="h-[50px] w-full rounded-[10px] border border-[#a8bda5] bg-white px-4 text-[14px] text-black shadow-[0px_0px_4px_rgba(0,0,0,0.2)] outline-none focus:border-[#234b36] placeholder:text-[#999]"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="block text-[18px] font-medium text-black mb-2">
                Why Do You Want to Adopt?
              </label>
              <textarea
                required
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Tell us why you would love to adopt this pet..."
                className="w-full rounded-[10px] border border-[#a8bda5] bg-white px-4 py-3 text-[14px] text-black shadow-[0px_0px_4px_rgba(0,0,0,0.2)] outline-none focus:border-[#234b36] placeholder:text-[#999]"
              />
            </div>

            <div className="mt-7 flex flex-col items-center gap-2.5">
              <button
                type="submit"
                className="h-[45px] w-full max-w-[304px] rounded-[10px] border border-[#234b36] bg-[#234b36] text-[14px] font-bold text-white shadow-[0px_0px_4px_rgba(0,0,0,0.25)] hover:bg-[#174638] transition-colors cursor-pointer"
              >
                Submit Adoption Request
              </button>
              <p className="font-[var(--font-inter)] text-[13px] font-bold text-[#777] text-center">
                We&apos;ll review your application and contact you soon.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
