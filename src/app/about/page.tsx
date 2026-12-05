import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const WHAT_WE_DO = [
  {
    title: "Animal Rescue",
    desc: "Helping injured and abandoned animals get rescued and receive immediate support.",
    img: "/assets/f94c6.png",
  },
  {
    title: "Medical Treatment",
    desc: "Providing proper veterinary care, diagnosis, and treatment for rescued animals.",
    img: "/assets/c61dd.png",
  },
  {
    title: "Rehabilitation",
    desc: "Supporting animals through recovery in a safe and caring environment.",
    img: "/assets/0fec4.png",
  },
  {
    title: "Adoption",
    desc: "Connecting recovered animals with loving and responsible families.",
    img: "/assets/e87bc.png",
  },
];

const TEAM_ROLES = [
  {
    title: "Animal Rescuer",
    desc: "Rescues injured and abandoned animals.",
    img: "/assets/3356a.png",
    href: "/dashboard/rescuer",
  },
  {
    title: "Veterinarian",
    desc: "Provides medical care and treatment.",
    img: "/assets/ca7a7.png",
    href: "/dashboard/vet",
  },
  {
    title: "Volunteer",
    desc: "Supports rescue and animal care activities.",
    img: "/assets/7bb6b.png",
    href: "/dashboard/volunteer",
  },
  {
    title: "Rehabilitation Center",
    desc: "Supports animal recovery and rehabilitation.",
    img: "/assets/7a8ff.png",
    href: "/dashboard/rehab",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f1e6]">
      <Navbar />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 sm:px-6 py-8 space-y-12">
        {/* Who We Are Hero Card */}
        <section className="rounded-[16px] bg-[#eaf0e7] p-6 sm:p-10 shadow-[0px_4px_4px_rgba(0,0,0,0.2)] grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          <div className="lg:col-span-6">
            <div className="h-[280px] sm:h-[380px] w-full overflow-hidden rounded-[16px] shadow-[0px_4px_4px_rgba(0,0,0,0.25)]">
              <img
                src="/assets/29bab.png"
                alt="Dog being cared for"
                className="size-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-4">
            <p className="font-[var(--font-inter)] text-[14px] font-medium text-[#52745d] tracking-wider">
              WHO WE ARE
            </p>
            <h1 className="text-[28px] sm:text-[30px] font-semibold text-[#234b36]">
              A Helping Hand for Every Animal
            </h1>
            <div className="space-y-3 font-[var(--font-inter)] text-[16px] leading-relaxed text-[#555]">
              <p>
                Animal Care is a dedicated platform designed to connect people
                with the resources needed to help injured, abandoned, and
                vulnerable animals.
              </p>
              <p>
                We bring together reporters, rescuers, veterinarians,
                volunteers, and rehabilitation centers to ensure every animal
                receives proper care and support.
              </p>
            </div>
          </div>
        </section>

        {/* Our Mission & Vision */}
        <section className="mx-auto max-w-[982px] rounded-[16px] bg-white p-6 sm:p-10 shadow-[0px_4px_4px_rgba(0,0,0,0.2)]">
          <h2 className="text-center text-[28px] sm:text-[30px] font-semibold text-[#234b36]">
            Our Mission &amp; Vision
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-[16px] bg-[#eaf0e7] p-7 shadow-[0px_4px_4px_rgba(0,0,0,0.2)] space-y-3">
              <img src="/assets/7211c.svg" alt="" className="size-[30px]" />
              <h3 className="text-[20px] font-bold text-black">Our Mission</h3>
              <p className="text-[16px] font-light text-black">
                To rescue vulnerable animals and provide them with proper medical
                care, rehabilitation, and a safe environment.
              </p>
            </div>
            <div className="rounded-[16px] bg-[#eaf0e7] p-7 shadow-[0px_4px_4px_rgba(0,0,0,0.2)] space-y-3">
              <img src="/assets/683ae.svg" alt="" className="size-[30px]" />
              <h3 className="text-[20px] font-bold text-black">Our Vision</h3>
              <p className="text-[16px] font-light text-black">
                To build a compassionate community where every animal is treated
                with kindness, care, and respect.
              </p>
            </div>
          </div>
        </section>

        {/* What We Do */}
        <section className="rounded-[16px] bg-white p-6 sm:p-10 shadow-[0px_4px_4px_rgba(0,0,0,0.2)]">
          <div className="text-center">
            <h2 className="text-[28px] sm:text-[30px] font-semibold text-[#234b36]">
              What We Do
            </h2>
            <p className="mt-2 text-[18px] sm:text-[20px] font-light text-black">
              Together, we make a difference in the lives of vulnerable animals.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHAT_WE_DO.map((item) => (
              <div
                key={item.title}
                className="border border-[#a8bda5] bg-white shadow-[0px_4px_4px_rgba(0,0,0,0.2)] overflow-hidden flex flex-col"
              >
                <div className="h-[196px] w-full">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="size-full object-cover"
                  />
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="text-[20px] font-semibold text-[#2f5138]">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-[#667568]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Meet Our Team */}
        <section className="rounded-[16px] bg-white p-6 sm:p-10 shadow-[0px_4px_4px_rgba(0,0,0,0.2)]">
          <div className="text-center">
            <h2 className="text-[28px] sm:text-[30px] font-semibold text-[#234b36]">
              Meet Our Team
            </h2>
            <p className="mx-auto mt-2 max-w-[762px] text-[18px] sm:text-[20px] font-light text-black">
              The dedicated team behind Animal Care, working together to make a
              difference in the lives of vulnerable animals.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_ROLES.map((role) => (
              <Link
                key={role.title}
                href={role.href}
                className="group border border-[#a8bda5] bg-white shadow-[0px_4px_4px_rgba(0,0,0,0.2)] overflow-hidden flex flex-col hover:border-[#234b36] transition-colors"
              >
                <div className="h-[196px] w-full overflow-hidden">
                  <img
                    src={role.img}
                    alt={role.title}
                    className="size-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="text-[20px] font-semibold text-[#2f5138]">
                    {role.title}
                  </h3>
                  <p className="text-[13px] text-[#667568]">{role.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="rounded-[16px] bg-[#eaf0e7] p-8 sm:p-12 text-center shadow-[0px_4px_4px_rgba(0,0,0,0.2)] space-y-5">
          <h2 className="text-[28px] sm:text-[30px] font-semibold text-[#234b36]">
            Together, We Can Make a Difference
          </h2>
          <p className="text-[14px] font-light text-black">
            Every small act of kindness brings hope to animals in need. Join us
            in creating a safer and kinder world for them.
          </p>
          <div className="flex flex-wrap justify-center gap-6 pt-2">
            <Link
              href="/signup"
              className="inline-flex h-[36px] min-w-[161px] items-center justify-center rounded-[10px] bg-[#c6a15b] px-6 text-[14px] font-bold text-white hover:bg-[#b38c46] transition-colors"
            >
              Get Involved
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-[36px] min-w-[161px] items-center justify-center rounded-[10px] bg-[#234b36] px-6 text-[14px] font-bold text-white hover:bg-[#174638] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
