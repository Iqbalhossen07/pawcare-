"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignUpPage() {
  const router = useRouter();
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard/user");
  };

  return (
    <div className="min-h-screen bg-[#f5f1e6] flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-[1280px] rounded-[20px] border border-[#eae7e0] bg-white p-6 sm:p-10 lg:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        {/* Left Illustration & Brand Column */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
          <Link href="/" className="relative h-[60px] w-[200px] overflow-hidden block">
            <img
              src="/assets/d62c3.png"
              alt="AnimalCare Logo"
              className="absolute left-[-4.57%] top-[-79.14%] h-[256.74%] w-full max-w-none pointer-events-none"
            />
          </Link>

          <div className="space-y-4 lg:pl-8">
            <h1 className="text-[28px] sm:text-[32px] font-semibold leading-tight text-[#174638]">
              Every Little Act of Care
              <br />
              Can Save a Life.
            </h1>
            <p className="max-w-[386px] font-[var(--font-inter)] text-[16px] text-[#666]">
              Together, we can rescue, care for, and give vulnerable animals a
              better chance at life.
            </p>
          </div>

          <div className="mx-auto w-full max-w-[420px]">
            <img
              src="/assets/ac589.png"
              alt="Cute cat peeking out of plant pot"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>

        {/* Right SignUp Form Card */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-[487px] rounded-[16px] border border-[#dce5da] bg-white p-6 sm:p-10 shadow-[0px_4px_4px_rgba(0,0,0,0.25)]">
            <h2 className="text-[28px] font-semibold text-[#174638]">
              Create Your Account
            </h2>
            <p className="mt-1 font-[var(--font-inter)] text-[18px] text-[#777]">
              Join us in making a difference in animal care and rescue
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-[18px] font-medium text-black mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  className="h-[50px] w-full rounded-[10px] border border-[#a8bda5] bg-white px-5 text-[13px] text-black shadow-[0px_0px_4px_rgba(0,0,0,0.2)] outline-none focus:border-[#234b36] placeholder:text-[#999]"
                />
              </div>

              <div>
                <label className="block text-[18px] font-medium text-black mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="Enter your Email"
                  className="h-[50px] w-full rounded-[10px] border border-[#a8bda5] bg-white px-5 text-[13px] text-black shadow-[0px_0px_4px_rgba(0,0,0,0.2)] outline-none focus:border-[#234b36] placeholder:text-[#999]"
                />
              </div>

              <div>
                <label className="block text-[18px] font-medium text-black mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    placeholder="Enter your Password"
                    className="h-[50px] w-full rounded-[10px] border border-[#a8bda5] bg-white pl-5 pr-12 text-[13px] text-black shadow-[0px_0px_4px_rgba(0,0,0,0.2)] outline-none focus:border-[#234b36] placeholder:text-[#999]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((p) => !p)}
                    aria-label="Toggle password visibility"
                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    <img src="/assets/1239d.svg" alt="" className="w-[18px]" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[18px] font-medium text-black mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirm ? "text" : "password"}
                    required
                    placeholder="Confirm your Password"
                    className="h-[50px] w-full rounded-[10px] border border-[#a8bda5] bg-white pl-5 pr-12 text-[13px] text-black shadow-[0px_0px_4px_rgba(0,0,0,0.2)] outline-none focus:border-[#234b36] placeholder:text-[#999]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((p) => !p)}
                    aria-label="Toggle confirm password visibility"
                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    <img src="/assets/1239d.svg" alt="" className="w-[18px]" />
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2.5 pt-1 font-[var(--font-inter)] text-[13px] text-[#555] cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="size-[14px] accent-[#174638]"
                />
                <span>I agree to the Terms &amp; Conditions and Privacy Policy.</span>
              </label>

              <button
                type="submit"
                className="h-[50px] w-full rounded-[10px] border border-[#234b36] bg-[#234b36] text-[20px] font-semibold text-white shadow-[0px_0px_7px_rgba(0,0,0,0.25)] hover:bg-[#174638] transition-colors cursor-pointer"
              >
                Create Account
              </button>
            </form>

            <p className="mt-4 text-center text-[18px] font-medium text-black">
              Already have an account?{" "}
              <Link href="/login" className="font-bold text-[#174638] hover:underline">
                Sign In
              </Link>
            </p>

            <div className="my-4 flex items-center gap-4">
              <div className="h-px flex-1 bg-[#d1d5db]" />
              <span className="text-[18px] font-medium text-black">Or</span>
              <div className="h-px flex-1 bg-[#d1d5db]" />
            </div>

            <button
              type="button"
              onClick={() => router.push("/dashboard/user")}
              className="flex h-[50px] w-full items-center justify-center gap-3 rounded-[10px] border border-[#a8bda5] bg-white text-[18px] font-light text-black shadow-[0px_0px_7px_rgba(0,0,0,0.2)] hover:bg-[#f8f6ef] transition-colors cursor-pointer"
            >
              <img src="/assets/0ae54.svg" alt="" className="size-[25px]" />
              <span>Continue with Google</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
