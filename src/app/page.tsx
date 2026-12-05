"use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PetDetailModal from "@/components/PetDetailModal";
import AdoptionRequestModal from "@/components/AdoptionRequestModal";
import { HOME_FEATURED_PETS, type Pet } from "@/data/mockData";

export default function HomePage() {
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [adoptPet, setAdoptPet] = useState<Pet | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f5ef]">
      <Navbar />

      {/* Hero Section */}
      <section className="w-full bg-[#f8f6ef]">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-[42px] py-12 lg:py-[55px] grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-[38px] sm:text-[48px] font-bold leading-[1.2] text-black">
              Every Animal Deserves{" "}
              <span className="text-[#234b36]">a Second Chance.</span>
            </h1>
            <p className="text-[18px] sm:text-[20px] font-medium text-[#667568] max-w-[600px]">
              Rescue, care, rehabilitate and find loving homes for animals in need.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                href="/report"
                className="inline-flex h-[64px] min-w-[240px] items-center justify-center gap-3 rounded-[10px] bg-[#234b36] px-6 text-[16px] font-semibold text-white shadow-[0px_4px_4px_rgba(0,0,0,0.25)] hover:bg-[#174638] transition-colors"
              >
                <img src="/assets/4a636.svg" alt="" className="size-[28px]" />
                <span>Report an Animal</span>
              </Link>
              <Link
                href="/adopt"
                className="inline-flex h-[64px] min-w-[240px] items-center justify-center gap-3 rounded-[10px] border border-[#234b36] bg-transparent px-6 text-[16px] font-semibold text-[#0a0a0a] shadow-[0px_4px_4px_rgba(0,0,0,0.18)] hover:bg-[#eaf0e7] transition-colors"
              >
                <img src="/assets/7d832.svg" alt="" className="size-[28px]" />
                <span>Explore Adoption</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[550px] h-[340px] sm:h-[430px] rounded-[30px] overflow-hidden shadow-[0px_4px_4px_rgba(0,0,0,0.25)]">
              <img
                src="/assets/d0e02.png"
                alt="Golden retriever and tabby cat together"
                className="size-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section id="mission" className="w-full bg-[#eaf0e7] py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 text-center">
          <h2 className="text-[32px] sm:text-[36px] font-bold text-[#26332b]">
            Our Mission
          </h2>
          <p className="mx-auto mt-4 max-w-[898px] text-[17px] leading-relaxed text-[#667568]">
            Our mission is to rescue vulnerable animals, provide proper medical
            treatment and rehabilitation, and connect them with loving forever
            homes through a coordinated and compassionate rescue system.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
            <div className="w-full max-w-[340px] min-h-[180px] rounded-[16px] bg-white px-7 py-6 shadow-[0px_4px_16px_rgba(47,81,56,0.2)] flex flex-col items-center text-center">
              <img src="/assets/cb220.svg" alt="" className="size-[33px]" />
              <h3 className="mt-3 text-[20px] font-semibold text-[#2f5138]">
                Rescue
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#667568]">
                Saving vulnerable animals from danger and providing them with
                immediate rescue support
              </p>
            </div>

            <div className="w-full max-w-[340px] min-h-[180px] rounded-[16px] bg-white px-7 py-6 shadow-[0px_4px_16px_rgba(47,81,56,0.2)] flex flex-col items-center text-center">
              <img src="/assets/b58b0.svg" alt="" className="size-[35px]" />
              <h3 className="mt-3 text-[20px] font-semibold text-[#2f5138]">
                Medical Treatment &amp; Care
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#667568]">
                Providing veterinary care and treatment to help injured animals
                recover.
              </p>
            </div>

            <div className="w-full max-w-[340px] min-h-[180px] rounded-[16px] bg-white px-7 py-6 shadow-[0px_4px_16px_rgba(47,81,56,0.2)] flex flex-col items-center text-center">
              <img src="/assets/e9e9a.svg" alt="" className="size-[35px]" />
              <h3 className="mt-3 text-[20px] font-semibold text-[#2f5138]">
                Rehabilitation
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#667568]">
                Supporting animal recovery and preparing them for a safe and
                loving home
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Give Them a Forever Home Section */}
      <section className="w-full bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="text-center">
            <h2 className="text-[32px] sm:text-[36px] font-bold text-[#26332b]">
              Give Them a Forever Home
            </h2>
            <p className="mt-3 text-[17px] text-[#667568]">
              Every rescued animal deserves a second chance at a loving home
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
            {HOME_FEATURED_PETS.map((pet) => (
              <div
                key={pet.id}
                className="w-full max-w-[340px] overflow-hidden rounded-[16px] border border-[#e5eae2] bg-white shadow-[0px_4px_16px_rgba(47,81,56,0.12)] flex flex-col"
              >
                <div className="h-[220px] w-full overflow-hidden">
                  <img
                    src={pet.image}
                    alt={pet.name}
                    className="size-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="text-[20px] font-semibold text-[#2f5138]">
                      {pet.name}
                    </h3>
                    <p className="mt-1 text-[13px] text-[#829084]">
                      {pet.ageLabel}
                    </p>
                    <p className="mt-2 text-[13px] text-[#667568]">
                      {pet.shortDesc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPet(pet)}
                    className="mt-2 h-[40px] w-full rounded-[10px] bg-[#234b36] text-[14px] font-medium text-white shadow-[0px_2px_8px_rgba(47,81,56,0.25)] hover:bg-[#174638] transition-colors cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/adopt"
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#234b36] hover:underline"
            >
              <span>Browse all available pets</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Be a Part of Their Journey Section */}
      <section id="services" className="w-full bg-[#f5f1e6] py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-[68px]">
          <div className="text-center max-w-[696px] mx-auto">
            <h2 className="text-[32px] sm:text-[36px] font-bold text-[#26332b]">
              Be a Part of Their Journey
            </h2>
            <p className="mt-3 text-[17px] text-[#667568]">
              Your kindness can change an animal&apos;s life. Join us in rescuing,
              caring for and protecting vulnerable animals.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex h-[40px] min-w-[250px] items-center justify-center gap-2.5 rounded-[10px] bg-[#234b36] px-6 text-[13px] font-medium text-white shadow-[0px_2px_8px_rgba(47,81,56,0.25)] hover:bg-[#174638] transition-colors"
            >
              <span>Contact Now</span>
              <img src="/assets/e09ee.svg" alt="" className="size-[20px]" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link href="/report" className="group text-center space-y-3">
              <div className="h-[160px] w-full overflow-hidden rounded-[12px] shadow-sm">
                <img
                  src="/assets/df41e.png"
                  alt="Rescue and Report"
                  className="size-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-[20px] font-semibold text-[#26332b] group-hover:text-[#174638]">
                Rescue &amp; Report
              </h3>
              <p className="text-[14px] text-[#667568]">
                Found an animal in need? Report it to help us arrange a rescue.
              </p>
            </Link>

            <Link href="/adopt" className="group text-center space-y-3">
              <div className="h-[160px] w-full overflow-hidden rounded-[12px] shadow-sm">
                <img
                  src="/assets/4653c.png"
                  alt="Adopt"
                  className="size-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-[20px] font-semibold text-[#26332b] group-hover:text-[#174638]">
                Adopt
              </h3>
              <p className="text-[14px] text-[#667568]">
                Give a rescued animal a loving forever home
              </p>
            </Link>

            <Link href="/dashboard/volunteer" className="group text-center space-y-3">
              <div className="h-[160px] w-full overflow-hidden rounded-[12px] shadow-sm">
                <img
                  src="/assets/34d46.png"
                  alt="Volunteer"
                  className="size-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-[20px] font-semibold text-[#26332b] group-hover:text-[#174638]">
                Volunteer
              </h3>
              <p className="text-[14px] text-[#667568]">
                Share your time and make a difference in an animal&apos;s life
              </p>
            </Link>

            <Link href="/donate" className="group text-center space-y-3">
              <div className="h-[160px] w-full overflow-hidden rounded-[12px] shadow-sm">
                <img
                  src="/assets/8a8d2.png"
                  alt="Donate"
                  className="size-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-[20px] font-semibold text-[#26332b] group-hover:text-[#174638]">
                Donate
              </h3>
              <p className="text-[14px] text-[#667568]">
                Support food, medical treatment and rehabilitation
              </p>
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      <PetDetailModal
        pet={selectedPet}
        onClose={() => setSelectedPet(null)}
        onAdopt={(pet) => setAdoptPet(pet)}
      />
      <AdoptionRequestModal
        pet={adoptPet}
        onClose={() => setAdoptPet(null)}
      />
    </div>
  );
}
