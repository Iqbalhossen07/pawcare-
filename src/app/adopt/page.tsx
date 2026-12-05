"use client";

import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PetDetailModal from "@/components/PetDetailModal";
import AdoptionRequestModal from "@/components/AdoptionRequestModal";
import { ADOPTION_PETS, type Pet } from "@/data/mockData";

const AGE_OPTIONS = [
  "Puppy (0-1 Year)",
  "Young (1-3 Year)",
  "Adult (3-7 Year)",
  "Senior (7+Years)",
] as const;

const SIZE_OPTIONS = ["Small", "Medium", "Large"] as const;
const GENDER_OPTIONS = ["Female", "Male"] as const;

export default function AdoptionPage() {
  const [search, setSearch] = useState("");
  const [ages, setAges] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);
  const [genders, setGenders] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [detailPet, setDetailPet] = useState<Pet | null>(null);
  const [adoptPet, setAdoptPet] = useState<Pet | null>(null);

  const toggleItem = (list: string[], setList: (v: string[]) => void, value: string) => {
    setList(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredPets = useMemo(() => {
    return ADOPTION_PETS.filter((pet) => {
      const matchesSearch =
        !search.trim() ||
        pet.name.toLowerCase().includes(search.toLowerCase()) ||
        pet.species.toLowerCase().includes(search.toLowerCase()) ||
        pet.shortDesc.toLowerCase().includes(search.toLowerCase());
      const matchesAge = ages.length === 0 || ages.includes(pet.ageCategory);
      const matchesSize = sizes.length === 0 || sizes.includes(pet.size);
      const matchesGender = genders.length === 0 || genders.includes(pet.gender);
      return matchesSearch && matchesAge && matchesSize && matchesGender;
    });
  }, [search, ages, sizes, genders]);

  const visiblePets = showAll ? filteredPets : filteredPets.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f1e6]">
      <Navbar />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 sm:px-6 lg:px-10 py-6 space-y-6">
        {/* Search Bar */}
        <div className="flex h-[50px] items-center gap-3 rounded-[10px] border border-[#a8bda5] bg-white px-6">
          <img src="/assets/269b9.svg" alt="" className="size-[22px]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by pet name, species, or personality..."
            className="w-full text-[15px] font-light text-black outline-none placeholder:text-[#667568]"
          />
          {(ages.length > 0 || sizes.length > 0 || genders.length > 0 || search) && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setAges([]);
                setSizes([]);
                setGenders([]);
              }}
              className="text-xs font-semibold text-[#234b36] hover:underline whitespace-nowrap cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Main Content: Filters + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-[#eaf0e7] bg-white rounded-[12px] overflow-hidden shadow-sm">
          {/* Left Filters Sidebar */}
          <aside className="lg:col-span-3 xl:col-span-2 border-b lg:border-b-0 lg:border-r border-[#eaf0e7] bg-white p-6 space-y-7">
            <div className="flex items-center gap-3">
              <img src="/assets/abf4b.svg" alt="" className="size-[28px]" />
              <h2 className="text-[20px] font-semibold text-black">Filters</h2>
            </div>

            <div className="space-y-3">
              <h3 className="text-[20px] font-normal text-black">Age</h3>
              <div className="space-y-2.5">
                {AGE_OPTIONS.map((age) => (
                  <label key={age} className="flex items-center gap-3 text-[15px] font-light text-black cursor-pointer">
                    <input
                      type="checkbox"
                      checked={ages.includes(age)}
                      onChange={() => toggleItem(ages, setAges, age)}
                      className="size-[18px] accent-[#234b36] rounded-none border-black"
                    />
                    <span>{age}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-[20px] font-normal text-black">Size</h3>
              <div className="space-y-2.5">
                {SIZE_OPTIONS.map((size) => (
                  <label key={size} className="flex items-center gap-3 text-[15px] font-light text-black cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sizes.includes(size)}
                      onChange={() => toggleItem(sizes, setSizes, size)}
                      className="size-[18px] accent-[#234b36]"
                    />
                    <span>{size}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-[20px] font-normal text-black">Gender</h3>
              <div className="space-y-2.5">
                {GENDER_OPTIONS.map((gender) => (
                  <label key={gender} className="flex items-center gap-3 text-[15px] font-light text-black cursor-pointer">
                    <input
                      type="checkbox"
                      checked={genders.includes(gender)}
                      onChange={() => toggleItem(genders, setGenders, gender)}
                      className="size-[18px] accent-[#234b36]"
                    />
                    <span>{gender}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Right Pets Grid */}
          <section className="lg:col-span-9 xl:col-span-10 p-6 lg:p-8">
            <h1 className="text-[32px] sm:text-[36px] font-semibold text-black">
              Available Pets
            </h1>
            <p className="mt-1 text-[18px] font-extralight text-black">
              {filteredPets.length === ADOPTION_PETS.length && !search
                ? "15 Pets match your search"
                : `${filteredPets.length} Pets match your search`}
            </p>

            {visiblePets.length === 0 ? (
              <div className="my-16 text-center space-y-3">
                <p className="text-lg font-medium text-[#2f5138]">
                  No pets match those exact filters right now.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setAges([]);
                    setSizes([]);
                    setGenders([]);
                  }}
                  className="rounded-[10px] bg-[#234b36] px-6 py-2 text-sm font-semibold text-white cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {visiblePets.map((pet) => {
                  const isFav = favorites.includes(pet.id);
                  return (
                    <div
                      key={pet.id}
                      className="relative flex flex-col overflow-hidden rounded-[10px] border border-[#eaf0e7] bg-white shadow-[0px_4px_4px_rgba(0,0,0,0.2)]"
                    >
                      <button
                        type="button"
                        onClick={() => toggleFavorite(pet.id)}
                        aria-label={`Favorite ${pet.name}`}
                        className="absolute right-3 top-3 z-10 flex size-8 items-center justify-center rounded-full bg-white/80 hover:bg-white shadow cursor-pointer"
                      >
                        <img
                          src="/assets/e2052.svg"
                          alt=""
                          className={`size-[20px] ${isFav ? "opacity-100 scale-110" : "opacity-75"}`}
                        />
                      </button>

                      <div className="h-[290px] w-full overflow-hidden">
                        <img
                          src={pet.image}
                          alt={pet.name}
                          className="size-full object-cover"
                        />
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between text-center">
                        <div>
                          <h3 className="text-[20px] font-semibold text-[#2f5138]">
                            {pet.name}
                          </h3>
                          <p className="mt-1 text-xs text-[#829084]">
                            {pet.ageLabel} • {pet.gender}
                          </p>
                          <p className="mx-auto mt-3 max-w-[230px] font-[var(--font-inter)] text-[12px] leading-relaxed text-black">
                            {pet.shortDesc}
                          </p>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setDetailPet(pet)}
                            className="h-[34px] rounded-[10px] bg-[#c6a15b] text-[14px] font-bold text-white hover:bg-[#b58e48] transition-colors cursor-pointer"
                          >
                            View Details
                          </button>
                          <button
                            type="button"
                            onClick={() => setAdoptPet(pet)}
                            className="h-[34px] rounded-[10px] bg-[#234b36] text-[14px] font-bold text-white hover:bg-[#174638] transition-colors cursor-pointer"
                          >
                            Adopt Now
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Show More Dots / Toggle */}
            {filteredPets.length > 3 && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  title={showAll ? "Show fewer pets" : "Show more pets"}
                  className="flex flex-col items-center gap-1 rounded-full px-4 py-1 hover:bg-[#eaf0e7] transition-colors cursor-pointer"
                >
                  <img src="/assets/52155.svg" alt="More pets" className="size-[42px]" />
                  <span className="text-xs font-medium text-[#234b36]">
                    {showAll ? "Show Less" : `Show All (${filteredPets.length})`}
                  </span>
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />

      <PetDetailModal
        pet={detailPet}
        onClose={() => setDetailPet(null)}
        onAdopt={(pet) => setAdoptPet(pet)}
      />
      <AdoptionRequestModal
        pet={adoptPet}
        onClose={() => setAdoptPet(null)}
      />
    </div>
  );
}
