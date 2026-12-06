import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About the Gym",
  description: "About FITNESS 360 in Six Mile, Guwahati.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#0d1117] py-20 text-[#f4f3ef] md:py-28">
      <div className="mx-auto max-w-5xl px-5 md:px-10">
        <p className="font-mono-tech mb-4 text-xs tracking-[0.18em] text-[#06b6d4] uppercase">
          About FITNESS 360
        </p>
        <h1 className="font-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.92] font-black tracking-[-0.03em] uppercase">
          A DISCIPLINED SPACE FOR REAL STRENGTH IN GUWAHATI.
        </h1>
        <p className="mt-8 text-lg leading-relaxed text-[#9e9e98]">
          Located at VIP Road, Six Mile, FITNESS 360 is built for individuals who
          take their training seriously. We combine commercial-grade free weights, strength machines,
          and functional conditioning with approachable floor coaching.
        </p>
        <div className="mt-14 grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
          <div className="bg-[#141418] p-8">
            <p className="font-display text-4xl font-black text-[#06b6d4]">06:00–22:00</p>
            <p className="font-mono-tech mt-2 text-xs text-[#9e9e98] uppercase">Mon – Sat Hours</p>
          </div>
          <div className="bg-[#141418] p-8">
            <p className="font-display text-4xl font-black text-[#f4f3ef]">100%</p>
            <p className="font-mono-tech mt-2 text-xs text-[#9e9e98] uppercase">Pro-Grade Iron</p>
          </div>
          <div className="bg-[#141418] p-8">
            <p className="font-display text-4xl font-black text-[#f4f3ef]">1-ON-1</p>
            <p className="font-mono-tech mt-2 text-xs text-[#9e9e98] uppercase">Floor Coaching</p>
          </div>
        </div>
        <div className="mt-12">
          <Link
            href="/contact"
            className="font-mono-tech inline-flex bg-[#06b6d4] px-7 py-4 text-xs font-semibold tracking-[0.14em] text-white uppercase"
          >
            Book a Free Trial
          </Link>
        </div>
      </div>
    </div>
  );
}
