"use client";

import { useLoad } from "@/components/LoadProvider";

interface LoadSummaryProps {
  courseCount: number; // number of courses offered
  totalUnits: number; // units of all courses combined
}

export default function LoadSummary({ courseCount, totalUnits }: LoadSummaryProps) {
  const load = useLoad();
  const enrolledCodes = Object.keys(load?.enrolledUnits ?? {});

  // Personal feature: add up the units of every enrolled course.
  const enrolledUnits = Object.values(load?.enrolledUnits ?? {}).reduce(
    (sum, units) => sum + units,
    0,
  );

  // One box per unit on offer; the first `enrolledUnits` boxes are filled in.
  const unitBoxes = Array.from({ length: totalUnits }, (_, index) => index < enrolledUnits);

  return (
    <footer className="sticky bottom-0 z-10 mt-5 border-t-[6px] border-double border-rule bg-paper py-4 sm:mt-6 sm:py-5 short:mt-4 short:py-2">
      <div aria-live="polite" className="flex items-end justify-between gap-4 sm:gap-8">
        <div className="min-w-0">
          <h2 className="font-narrow text-xl font-bold tracking-[0.08em] sm:text-2xl">TOTAL UNITS</h2>
          <p className="mt-1 text-sm text-soft sm:text-lg">
            {enrolledCodes.length > 0
              ? `${enrolledCodes.length} of ${courseCount} subjects: ${enrolledCodes.join(", ")}`
              : "No subjects enrolled yet."}
          </p>
        </div>

        <p className="flex shrink-0 items-baseline gap-2 font-narrow font-bold tabular-nums">
          <span className="text-5xl leading-none sm:text-7xl short:text-6xl">{enrolledUnits}</span>
          <span className="text-lg text-soft sm:text-2xl">of {totalUnits}</span>
        </p>
      </div>

      {/* Tick boxes like the ones on a printed form: one per unit, filled when enrolled. */}
      <div aria-hidden="true" className="mt-2 flex gap-1">
        {unitBoxes.map((filled, index) => (
          // The boxes never move or reorder, so the index is a safe key here.
          <span
            key={index}
            className={`size-5 border-2 border-rule transition-colors sm:size-6 short:size-5 ${filled ? "bg-ink" : "bg-field"}`}
          />
        ))}
      </div>
    </footer>
  );
}
