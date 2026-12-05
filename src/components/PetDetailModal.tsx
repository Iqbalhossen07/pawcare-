"use client";

import type { Pet } from "@/data/mockData";

interface PetDetailModalProps {
  pet: Pet | null;
  onClose: () => void;
  onAdopt: (pet: Pet) => void;
}

export default function PetDetailModal({
  pet,
  onClose,
  onAdopt,
}: PetDetailModalProps) {
  if (!pet) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-[20px] bg-white shadow-2xl border border-[#e5eae2]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close pet details"
          className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center rounded-full bg-white/90 text-[#174638] shadow hover:bg-[#eaf0e7] cursor-pointer"
        >
          ✕
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="h-[260px] md:h-full bg-[#eaf0e7]">
            <img
              src={pet.image}
              alt={pet.name}
              className="size-full object-cover"
            />
          </div>
          <div className="p-6 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-[26px] font-semibold text-[#2f5138]">
                  {pet.name}
                </h3>
                <span className="rounded-full bg-[#eaf0e7] px-3 py-1 text-xs font-semibold text-[#174638]">
                  {pet.species}
                </span>
              </div>
              <p className="mt-1 text-sm text-[#829084]">{pet.ageLabel}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-[#555]">
                {pet.fullBio}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-lg bg-[#f5f1e6] p-2.5">
                  <span className="block text-[#667568]">Size</span>
                  <span className="font-semibold text-[#174638]">{pet.size}</span>
                </div>
                <div className="rounded-lg bg-[#f5f1e6] p-2.5">
                  <span className="block text-[#667568]">Gender</span>
                  <span className="font-semibold text-[#174638]">{pet.gender}</span>
                </div>
                <div className="rounded-lg bg-[#f5f1e6] p-2.5">
                  <span className="block text-[#667568]">Location</span>
                  <span className="font-semibold text-[#174638]">{pet.location}</span>
                </div>
                <div className="rounded-lg bg-[#f5f1e6] p-2.5">
                  <span className="block text-[#667568]">Health</span>
                  <span className="font-semibold text-[#174638]">
                    {pet.vaccinated ? "Vaccinated" : "In Care"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-10 rounded-[10px] border border-[#234b36] text-sm font-semibold text-[#234b36] hover:bg-[#eaf0e7] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onAdopt(pet);
                }}
                className="flex-1 h-10 rounded-[10px] bg-[#234b36] text-sm font-semibold text-white hover:bg-[#174638] cursor-pointer"
              >
                Adopt Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
