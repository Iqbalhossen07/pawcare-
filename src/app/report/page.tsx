"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const URGENCY_LEVELS = ["Low", "Medium", "High"] as const;

export default function ReportAnimalPage() {
  const [animalType, setAnimalType] = useState("");
  const [urgency, setUrgency] = useState<"Low" | "Medium" | "High">("Medium");
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [location, setLocation] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 5);
    setPhotos(files.map((f) => f.name));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(1050 + Math.random() * 900);
    setSubmittedId(`#PC-${randomNum}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f1e6]">
      <Navbar />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <div className="relative flex h-[69px] w-[79px] items-center justify-center">
            <img src="/assets/d1188.svg" alt="" className="size-full" />
            <img
              src="/assets/b2e5e.svg"
              alt="Warning"
              className="absolute size-[44px]"
            />
          </div>
          <h1 className="mt-3 text-[32px] sm:text-[36px] font-semibold text-black">
            Report an Animal
          </h1>
          <p className="mt-2 max-w-[490px] font-[var(--font-inter)] text-[17px] text-[#666]">
            Help us save a life. Report an injured, sick, or abandoned animal,
            and our rescue team will take action
          </p>
        </div>

        {/* Form Card */}
        <div className="mx-auto mt-8 max-w-[1000px] rounded-[16px] border border-[#e5e5e5] bg-white p-6 sm:p-12 shadow-sm">
          {submittedId ? (
            <div className="py-12 text-center space-y-4">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#eaf0e7] text-3xl text-[#234b36]">
                ✓
              </div>
              <h2 className="text-[28px] font-semibold text-[#234b36]">
                Rescue Request Submitted!
              </h2>
              <p className="text-[16px] text-[#555] max-w-lg mx-auto">
                Your report has been logged as{" "}
                <span className="font-bold text-[#174638]">{submittedId}</span>{" "}
                with <span className="font-semibold">{urgency}</span> urgency. A
                nearby rescuer has been notified.
              </p>
              <div className="pt-4 flex flex-wrap justify-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedId(null);
                    setDescription("");
                    setLocation("");
                    setPhotos([]);
                  }}
                  className="h-[46px] rounded-[10px] border border-[#234b36] px-6 text-sm font-semibold text-[#234b36] hover:bg-[#eaf0e7] cursor-pointer"
                >
                  Submit Another Report
                </button>
                <Link
                  href="/dashboard/user"
                  className="inline-flex h-[46px] items-center rounded-[10px] bg-[#234b36] px-6 text-sm font-semibold text-white hover:bg-[#174638]"
                >
                  Track Case in Dashboard
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="text-[22px] font-semibold text-black">
                Animal Information
              </h2>

              {/* Animal Type */}
              <div>
                <label className="block text-[14px] text-black mb-2">
                  Animal Type <span className="text-[#ff3d00]">*</span>
                </label>
                <select
                  required
                  value={animalType}
                  onChange={(e) => setAnimalType(e.target.value)}
                  className="h-[54px] w-full rounded-[10px] border border-[#a8bda5] bg-white px-4 text-[14px] font-light text-black outline-none focus:border-[#234b36]"
                >
                  <option value="">Select Animal Type</option>
                  <option value="Dog">Dog</option>
                  <option value="Cat">Cat</option>
                  <option value="Puppy">Puppy</option>
                  <option value="Kitten">Kitten</option>
                  <option value="Bird">Bird</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Urgency Level */}
              <div>
                <label className="block text-[14px] text-black mb-2">
                  Urgency Level <span className="text-[#ff3d00]">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {URGENCY_LEVELS.map((level) => {
                    const active = urgency === level;
                    return (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setUrgency(level)}
                        className={`h-[54px] rounded-[10px] border text-[15px] transition-colors cursor-pointer ${
                          active
                            ? "border-[#234b36] bg-[#eaf0e7] font-semibold text-[#174638]"
                            : "border-[#a8bda5] bg-white font-extralight text-black hover:bg-[#f8f6ef]"
                        }`}
                      >
                        {level}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-[14px] text-black mb-2">
                  Description <span className="text-[#ff3d00]">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the animal's condition, behaviour, and any visible injuries."
                  className="w-full rounded-[10px] border border-[#a8bda5] bg-white px-4 py-3 text-[14px] font-light text-black outline-none focus:border-[#234b36] placeholder:text-[#667568]"
                />
              </div>

              {/* Photo Upload */}
              <div>
                <label className="block text-[14px] text-black mb-2">
                  Photo (Optional, max 5)
                </label>
                <label className="flex h-[106px] w-full cursor-pointer flex-col items-center justify-center rounded-[10px] border border-[#a8bda5] bg-white hover:bg-[#f8f6ef] transition-colors px-4 text-center">
                  <img
                    src="/assets/2ac81.svg"
                    alt=""
                    className="size-[25px] mb-1"
                  />
                  <span className="text-[13px] font-light text-black">
                    {photos.length > 0
                      ? `${photos.length} file(s) selected: ${photos.join(", ")}`
                      : "Click to upload or drag and drop"}
                  </span>
                  <span className="text-[12px] font-light text-[#667568]">
                    PNG, JPG up to 10MB
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Location */}
              <div>
                <label className="block text-[14px] text-black mb-2">
                  Location <span className="text-[#ff3d00]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter the location or full address"
                  className="h-[54px] w-full rounded-[10px] border border-[#a8bda5] bg-white px-4 text-[14px] font-light text-black outline-none focus:border-[#234b36]"
                />
              </div>

              {/* Contact Info */}
              <h2 className="pt-2 text-[22px] font-semibold text-black">
                Your Contact Information
              </h2>

              <div>
                <label className="block text-[14px] text-black mb-2">
                  Full Name <span className="text-[#ff3d00]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="h-[54px] w-full rounded-[10px] border border-[#a8bda5] bg-white px-4 text-[14px] font-light text-black outline-none focus:border-[#234b36]"
                />
              </div>

              <div>
                <label className="block text-[14px] text-black mb-2">
                  Phone Number <span className="text-[#ff3d00]">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your phone number"
                  className="h-[54px] w-full rounded-[10px] border border-[#a8bda5] bg-white px-4 text-[14px] font-light text-black outline-none focus:border-[#234b36]"
                />
              </div>

              <button
                type="submit"
                className="h-[54px] w-full rounded-[10px] border border-[#a8bda5] bg-[#234b36] text-[16px] font-semibold text-white shadow-[0px_4px_4px_rgba(0,0,0,0.25)] hover:bg-[#174638] transition-colors cursor-pointer"
              >
                Submit Rescue Request
              </button>

              <p className="text-center text-[16px] font-light text-black pt-2">
                Emergency? Call our 24/7 hotline:{" "}
                <span className="font-medium">+1 (555) 911-PAWS</span>
              </p>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
