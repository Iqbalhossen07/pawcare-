"use client";

import Link from "next/link";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="w-full bg-[#174638] text-white">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[44px] pt-10 pb-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="block w-[260px]">
              <img
                src="/assets/1f50f.png"
                alt="PawCare Logo"
                className="h-[88px] w-auto object-contain"
              />
            </Link>
            <p className="max-w-[290px] text-[16px] leading-relaxed text-white/90">
              A kinder world for every animal. Together, we can rescue, care for,
              and protect vulnerable animals.
            </p>
            <div className="flex items-center gap-5 pt-2">
              <a
                href="#facebook"
                aria-label="Facebook"
                className="relative size-[24px] hover:opacity-80 transition-opacity"
              >
                <div
                  className="size-full"
                  style={{
                    maskImage: 'url("/assets/b873d.svg")',
                    WebkitMaskImage: 'url("/assets/b873d.svg")',
                    maskSize: "24px 24px",
                    maskRepeat: "no-repeat",
                  }}
                >
                  <img src="/assets/830ae.svg" alt="" className="size-full" />
                </div>
              </a>
              <a href="#instagram" aria-label="Instagram" className="hover:opacity-80">
                <img src="/assets/19317.svg" alt="Instagram" className="size-[24px]" />
              </a>
              <a href="#x" aria-label="X" className="hover:opacity-80">
                <img src="/assets/9ab01.svg" alt="X" className="size-[24px]" />
              </a>
              <a href="#youtube" aria-label="YouTube" className="hover:opacity-80">
                <img src="/assets/b7261.svg" alt="YouTube" className="size-[26px]" />
              </a>
              <a href="mailto:cipher@gmail.com" aria-label="Email" className="hover:opacity-80">
                <img src="/assets/a0573.svg" alt="Email" className="h-[18px] w-[22px]" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[20px] font-bold text-[#f5f1e6]">Quick Links</h3>
            <img src="/assets/c671a.svg" alt="" className="w-[100px] h-[2px]" />
            <ul className="space-y-2.5 pt-2 font-[var(--font-inter)] text-[15px]">
              <li>
                <Link href="/" className="hover:text-[#c6a15b] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#c6a15b] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/donate" className="hover:text-[#c6a15b] transition-colors">
                  Donation
                </Link>
              </li>
              <li>
                <Link href="/report" className="hover:text-[#c6a15b] transition-colors">
                  Rescue Cases
                </Link>
              </li>
              <li>
                <Link href="/adopt" className="hover:text-[#c6a15b] transition-colors">
                  Adopt a Pet
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[20px] font-bold text-[#f5f1e6]">Our Services</h3>
            <img src="/assets/c671a.svg" alt="" className="w-[100px] h-[2px]" />
            <ul className="space-y-2.5 pt-2 font-[var(--font-inter)] text-[15px]">
              <li>
                <Link href="/report" className="hover:text-[#c6a15b] transition-colors">
                  Animal Rescue
                </Link>
              </li>
              <li>
                <Link href="/dashboard/vet" className="hover:text-[#c6a15b] transition-colors">
                  Medical Treatment
                </Link>
              </li>
              <li>
                <Link href="/dashboard/rehab" className="hover:text-[#c6a15b] transition-colors">
                  Rehabilitation
                </Link>
              </li>
              <li>
                <Link href="/adopt" className="hover:text-[#c6a15b] transition-colors">
                  Pet Adoption
                </Link>
              </li>
              <li>
                <Link href="/dashboard/volunteer" className="hover:text-[#c6a15b] transition-colors">
                  Volunteer With Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[20px] font-bold text-[#f5f1e6]">Contact Us</h3>
            <img src="/assets/c671a.svg" alt="" className="w-[100px] h-[2px]" />
            <ul className="space-y-2.5 pt-2 font-[var(--font-inter)] text-[15px]">
              <li>Cipher@gmail.com</li>
              <li>+8801823851524</li>
              <li>Dhaka, Bangladesh</li>
              <li className="pt-2">
                <Link
                  href="/dashboard/admin"
                  className="text-xs font-semibold text-[#c6a15b] hover:underline"
                >
                  Admin & Staff Portal →
                </Link>
              </li>
            </ul>
          </div>

          {/* Stay Updated */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[20px] font-bold text-[#f5f1e6]">Stay Updated</h3>
            <img src="/assets/c671a.svg" alt="" className="w-[100px] h-[2px]" />
            <p className="pt-2 font-[var(--font-inter)] text-[14px] leading-snug text-white/90">
              Get the latest rescue stories, adoption updates, and news from
              AnimalCare.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5 pt-1">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="h-[38px] w-full rounded-[10px] border border-black bg-[#f5f1e6] px-3 text-center text-[12px] text-[#174638] placeholder:text-[#174638]/75 outline-none"
              />
              <button
                type="submit"
                className="h-[38px] w-full rounded-[10px] bg-[#c6a15b] text-[12px] font-bold text-[#174638] shadow-[0px_2px_8px_rgba(47,81,56,0.25)] hover:bg-[#b8924d] transition-colors cursor-pointer"
              >
                {subscribed ? "Subscribed ✓" : "Subscribe"}
              </button>
            </form>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="mt-10 border-t border-[#a8bda5] pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-[#f5f1e6] font-[var(--font-inter)]">
          <p>© 2026 AnimalCare. All Rights Reserved.</p>
          <p className="flex items-center gap-2">
            <img src="/assets/1f8ec.svg" alt="" className="size-[20px]" />
            <span>A Better World for Every Animal</span>
          </p>
          <p className="flex items-center gap-2">
            <Link href="/contact" className="hover:underline">Privacy Policy</Link>
            <span>|</span>
            <Link href="/contact" className="hover:underline">Terms of Service</Link>
            <span>|</span>
            <Link href="/contact" className="hover:underline">Help &amp; Support</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
