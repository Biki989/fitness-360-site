import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for FITNESS 360, Guwahati.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#f4f3ef] py-20 text-[#0d1117] md:py-28">
      <div className="mx-auto max-w-3xl px-5 md:px-10">
        <p className="font-mono-tech mb-4 text-xs tracking-[0.18em] text-[#0e7490] uppercase">
          Legal
        </p>
        <h1 className="font-display text-4xl font-black uppercase">Privacy Policy</h1>
        <p className="mt-6 text-sm leading-relaxed text-[#585852]">
          FITNESS 360 respects your privacy. Information submitted through our trial or
          membership enquiry forms (name, phone number, and fitness goals) is used solely to
          schedule your visit and respond to your enquiry. We do not sell or share your personal
          details with third parties.
        </p>
      </div>
    </div>
  );
}
