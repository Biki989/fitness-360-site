import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Class Schedule & Hours",
  description: "Opening hours and training shifts at FITNESS 360, Six Mile, Guwahati.",
};

const HOURS = [
  { day: "Monday", hours: "6:00 AM – 10:00 PM", focus: "Strength & Conditioning" },
  { day: "Tuesday", hours: "6:00 AM – 10:00 PM", focus: "Hypertrophy & Core" },
  { day: "Wednesday", hours: "6:00 AM – 10:00 PM", focus: "HIIT & Functional" },
  { day: "Thursday", hours: "6:00 AM – 10:00 PM", focus: "Strength & Mobility" },
  { day: "Friday", hours: "6:00 AM – 10:00 PM", focus: "Full Body & Conditioning" },
  { day: "Saturday", hours: "6:00 AM – 10:00 PM", focus: "Open Floor & PR Day" },
  { day: "Sunday", hours: "Closed", focus: "Recovery & Rest" },
];

export default function SchedulePage() {
  return (
    <div className="bg-[#f4f3ef] py-20 text-[#0d1117] md:py-28">
      <div className="mx-auto max-w-5xl px-5 md:px-10">
        <p className="font-mono-tech mb-4 text-xs tracking-[0.18em] text-[#0e7490] uppercase">
          Schedule & Hours
        </p>
        <h1 className="font-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.92] font-black tracking-[-0.03em] uppercase">
          FLOOR HOURS.
        </h1>
        <div className="mt-12 border-t border-black/15">
          {HOURS.map((h) => (
            <div
              key={h.day}
              className="grid grid-cols-1 gap-2 border-b border-black/15 py-5 md:grid-cols-3 md:items-center"
            >
              <span className="font-display text-xl font-bold uppercase">{h.day}</span>
              <span className="font-mono-tech text-xs text-[#585852] uppercase">{h.hours}</span>
              <span className="text-sm text-[#585852]">{h.focus}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
