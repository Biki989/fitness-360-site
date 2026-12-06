import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Membership Plans",
  description: "Monthly, quarterly, and annual membership plans at FITNESS 360, Guwahati.",
};

export default function MembershipPage() {
  return (
    <div className="bg-[#0d1117] py-20 text-[#f4f3ef] md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <p className="font-mono-tech mb-4 text-xs tracking-[0.18em] text-[#06b6d4] uppercase">
          Membership Plans
        </p>
        <h1 className="font-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.92] font-black tracking-[-0.03em] uppercase">
          SIMPLE, HONEST PRICING.
        </h1>
        <p className="mt-4 max-w-xl text-sm text-[#9e9e98]">
          Configurable demo pricing—walk in at 90 Silarai Path, Six Mile for current seasonal
          offers and student discounts.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="border border-white/10 bg-[#141418] p-8">
            <p className="font-mono-tech text-xs text-[#9e9e98] uppercase">Monthly</p>
            <p className="font-display mt-3 text-5xl font-black">₹1,500</p>
            <p className="mt-4 text-sm text-[#9e9e98]">Full floor access + general trainer support.</p>
          </div>
          <div className="border border-[#06b6d4] bg-[#17171b] p-8">
            <p className="font-mono-tech text-xs text-[#06b6d4] uppercase">Quarterly</p>
            <p className="font-display mt-3 text-5xl font-black">₹3,999</p>
            <p className="mt-4 text-sm text-[#9e9e98]">Custom workout split + monthly check-in.</p>
          </div>
          <div className="border border-white/10 bg-[#141418] p-8">
            <p className="font-mono-tech text-xs text-[#9e9e98] uppercase">Annual</p>
            <p className="font-display mt-3 text-5xl font-black">₹12,999</p>
            <p className="mt-4 text-sm text-[#9e9e98]">12 months unlimited + PT priority rates.</p>
          </div>
        </div>
        <div className="mt-12">
          <Link
            href="/contact"
            className="font-mono-tech inline-flex bg-[#06b6d4] px-7 py-4 text-xs font-semibold tracking-[0.14em] text-white uppercase"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </div>
  );
}
