"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Mission", href: "/#mission" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/adopt" },
  { label: "Rescue Cases", href: "/report" },
  { label: "Contact", href: "/contact" },
];

const QUICK_SEARCH_ROUTES = [
  { title: "Home Page", path: "/", category: "Public" },
  { title: "Adopt a Pet", path: "/adopt", category: "Public" },
  { title: "Report an Animal", path: "/report", category: "Public" },
  { title: "Donate to PawCare", path: "/donate", category: "Public" },
  { title: "About Us", path: "/about", category: "Public" },
  { title: "Contact Us & FAQ", path: "/contact", category: "Public" },
  { title: "Log In", path: "/login", category: "Auth" },
  { title: "Sign Up", path: "/signup", category: "Auth" },
  { title: "General User Dashboard", path: "/dashboard/user", category: "Dashboard" },
  { title: "Rescuer Dashboard", path: "/dashboard/rescuer", category: "Dashboard" },
  { title: "Volunteer Dashboard", path: "/dashboard/volunteer", category: "Dashboard" },
  { title: "Veterinarian Dashboard", path: "/dashboard/vet", category: "Dashboard" },
  { title: "Rehabilitation Center Dashboard", path: "/dashboard/rehab", category: "Dashboard" },
  { title: "Admin Dashboard (Users)", path: "/dashboard/admin", category: "Admin" },
  { title: "Admin – Rescue Case Management", path: "/dashboard/admin/rescue-cases", category: "Admin" },
  { title: "Admin – Adoption Management", path: "/dashboard/admin/adoptions", category: "Admin" },
  { title: "Admin – Donation Management", path: "/dashboard/admin/donations", category: "Admin" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filtered = QUICK_SEARCH_ROUTES.filter(
    (r) =>
      r.title.toLowerCase().includes(query.toLowerCase()) ||
      r.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-[0px_4px_4px_0px_rgba(0,0,0,0.12)]">
      <div className="mx-auto flex h-[80px] max-w-[1440px] items-center justify-between px-6 lg:px-[59px]">
        {/* Brand Logo (cropped Figma asset d62c3.png) */}
        <Link href="/" className="relative h-[50px] w-[200px] shrink-0 overflow-hidden">
          <img
            src="/assets/d62c3.png"
            alt="AnimalCare Logo"
            className="absolute left-[-4.57%] top-[-79.14%] h-[256.74%] w-full max-w-none pointer-events-none"
          />
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-3 xl:gap-5">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : !item.href.includes("#") && pathname.startsWith(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`rounded-[8px] px-3.5 py-1.5 text-[16px] xl:text-[17px] whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-[#eaf0e7] font-semibold text-[#174638] border-b-2 border-[#234b36]"
                    : "font-medium text-[#34483a] hover:bg-[#eaf0e7]/60 hover:text-[#174638]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Search + Sign In + Mobile Toggle */}
        <div className="flex items-center gap-4 lg:gap-6">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search site and dashboards"
            className="flex size-9 items-center justify-center rounded-full hover:bg-[#eaf0e7] transition-colors cursor-pointer"
          >
            <img src="/assets/2aedc.svg" alt="Search" className="size-[24px]" />
          </button>

          <Link
            href="/login"
            className="hidden sm:inline-flex h-[36px] min-w-[132px] items-center justify-center rounded-[8px] bg-[#234b36] px-5 text-[16px] font-semibold text-white hover:bg-[#174638] transition-colors"
          >
            Sign In
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-[#234b36] hover:bg-[#eaf0e7]"
            aria-label="Toggle navigation menu"
          >
            <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#e5eae2] bg-white px-6 py-4 space-y-2">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : !item.href.includes("#") && pathname.startsWith(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block rounded-[8px] px-3 py-2 text-[16px] transition-colors ${
                  isActive
                    ? "bg-[#eaf0e7] font-semibold text-[#174638]"
                    : "font-medium text-[#34483a] hover:bg-[#eaf0e7]/60 hover:text-[#174638]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-2 flex flex-wrap gap-2">
            <Link
              href="/donate"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex h-9 items-center justify-center rounded-[8px] border border-[#234b36] px-4 text-sm font-semibold text-[#234b36]"
            >
              Donate
            </Link>
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex h-9 items-center justify-center rounded-[8px] bg-[#234b36] px-5 text-sm font-semibold text-white"
            >
              Sign In
            </Link>
          </div>
        </div>
      )}

      {/* Quick Search / Screen Navigator Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 pt-24 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-white p-5 shadow-2xl border border-[#a8bda5]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[#eaf0e7] pb-3">
              <img src="/assets/2aedc.svg" alt="" className="size-5" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages, pets, or role dashboards..."
                className="w-full text-[15px] text-[#26332b] outline-none placeholder:text-[#667568]"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-xs font-medium text-[#667568] hover:text-black px-2 py-1 rounded bg-[#f5f1e6]"
              >
                ESC
              </button>
            </div>
            <div className="mt-3 max-h-80 overflow-y-auto divide-y divide-[#f5f1e6]">
              {filtered.map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setQuery("");
                    router.push(item.path);
                  }}
                  className="flex w-full items-center justify-between px-3 py-2.5 text-left hover:bg-[#eaf0e7] rounded-lg transition-colors cursor-pointer"
                >
                  <span className="text-[14px] font-medium text-[#174638]">
                    {item.title}
                  </span>
                  <span className="rounded-full bg-[#f5f1e6] px-2.5 py-0.5 text-[11px] font-semibold text-[#234b36]">
                    {item.category}
                  </span>
                </button>
              ))}
              {filtered.length === 0 && (
                <p className="py-6 text-center text-sm text-[#667568]">
                  No matching pages found.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
