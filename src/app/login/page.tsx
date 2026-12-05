"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const ROLE_ROUTES = [
  { label: "General User", href: "/dashboard/user" },
  { label: "Rescuer", href: "/dashboard/rescuer" },
  { label: "Volunteer", href: "/dashboard/volunteer" },
  { label: "Veterinarian", href: "/dashboard/vet" },
  { label: "Rehabilitation Center", href: "/dashboard/rehab" },
  { label: "Admin", href: "/dashboard/admin" },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [roleHref, setRoleHref] = useState("/dashboard/user");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(roleHref);
  };

  return (
    <div className="min-h-screen bg-[#f5f1e6] flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-[1200px] rounded-[20px] bg-white p-6 sm:p-10 lg:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        {/* Left Form Column */}
        <div className="lg:col-span-6 mx-auto w-full max-w-[380px] space-y-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xs font-semibold text-[#234b36] hover:underline">
              ← Back to Home
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <h1 className="text-[34px] sm:text-[40px] font-bold leading-tight">
              <span className="text-[#234b36]">Welcome</span>{" "}
              <span className="text-black">Back</span>
            </h1>
            <img
              src="/assets/943fd.svg"
              alt="Wave"
              className="size-[44px] shrink-0"
            />
          </div>

          <button
            type="button"
            onClick={() => router.push(roleHref)}
            className="flex h-[50px] w-full items-center justify-center gap-3 rounded-[10px] border border-[#a8bda5] bg-white text-[18px] font-light text-black shadow-[0px_0px_4px_rgba(0,0,0,0.2)] hover:bg-[#f8f6ef] transition-colors cursor-pointer"
          >
            <img src="/assets/0ae54.svg" alt="" className="size-[22px]" />
            <span>Log in With Google</span>
          </button>

          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-[#d1d5db]" />
            <span className="text-[22px] text-black">Or</span>
            <div className="h-px flex-1 bg-[#d1d5db]" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="h-[50px] w-full rounded-[10px] border border-[#a8bda5] bg-white px-5 text-[18px] font-light text-black shadow-[0px_0px_4px_rgba(0,0,0,0.2)] outline-none focus:border-[#234b36] placeholder:text-black/70"
              />
            </div>

            <div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="h-[50px] w-full rounded-[10px] border border-[#a8bda5] bg-white px-5 text-[18px] font-light text-black shadow-[0px_0px_4px_rgba(0,0,0,0.2)] outline-none focus:border-[#234b36] placeholder:text-black/70"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#667568] mb-1">
                Sign in as (Dashboard Role)
              </label>
              <select
                value={roleHref}
                onChange={(e) => setRoleHref(e.target.value)}
                className="h-[44px] w-full rounded-[10px] border border-[#a8bda5] bg-[#f8f6ef] px-4 text-[14px] font-medium text-[#174638] outline-none"
              >
                {ROLE_ROUTES.map((role) => (
                  <option key={role.href} value={role.href}>
                    {role.label}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center gap-3 text-[18px] font-medium text-black cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="size-[18px] accent-[#234b36] border border-black"
              />
              <span>Remember for 30 days</span>
            </label>

            <button
              type="submit"
              className="mt-2 h-[50px] w-full rounded-[10px] border border-[#234b36] bg-[#234b36] text-[20px] font-semibold text-white shadow-[0px_0px_7px_rgba(0,0,0,0.25)] hover:bg-[#174638] transition-colors cursor-pointer"
            >
              Log In
            </button>
          </form>

          <p className="text-center text-[18px] font-medium text-black">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="font-bold text-[#234b36] hover:underline">
              Sign Up
            </Link>
          </p>
        </div>

        {/* Right Image Column */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-[535px] h-[380px] sm:h-[620px] overflow-hidden rounded-[20px] shadow-[5px_10px_4px_rgba(0,0,0,0.25)]">
            <img
              src="/assets/2062e.png"
              alt="Kitten on pink sofa"
              className="size-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
