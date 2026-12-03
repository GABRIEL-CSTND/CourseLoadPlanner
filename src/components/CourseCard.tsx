"use client";

import { useState } from "react";
import { useLoad } from "@/components/LoadProvider";
import Stamp from "@/components/Stamp";

interface CourseCardProps {
  code: string;
  title: string;
  units: number;
}

export default function CourseCard({ code, title, units }: CourseCardProps) {
  // Each card has its own state, so every card enrolls and drops independently.
  const [isEnrolled, setIsEnrolled] = useState(false);
  // When the course was last enrolled; the stamp prints this date.
  const [enrolledOn, setEnrolledOn] = useState<Date | null>(null);
  // After a drop, the stamp stays on the card until the eraser has rubbed it out.
  const [isErasing, setIsErasing] = useState(false);
  const load = useLoad();

  function handleClick() {
    const nextEnrolled = !isEnrolled;
    setIsEnrolled(nextEnrolled);
    // Enrolling records today's date for the stamp.
    if (nextEnrolled) setEnrolledOn(new Date());
    // Dropping starts the erase animation; enrolling again stops it.
    setIsErasing(!nextEnrolled);
    // Personal feature: report the change so the Total Units line can update.
    load?.setCourseEnrolled(code, units, nextEnrolled);
  }

  return (
    <article className={`flex flex-col border-2 bg-field ${isEnrolled ? "border-ink" : "border-rule"}`}>
      <div className="flex justify-between border-b border-rule px-5 py-2 font-narrow text-sm font-semibold tracking-[0.1em] text-soft short:py-1">
        <span>SUBJECT CODE</span>
        <span>UNITS</span>
      </div>

      <div className="flex items-baseline justify-between gap-4 px-5 pt-4 font-narrow text-4xl font-bold tabular-nums sm:text-[3.25rem] short:pt-2 short:text-4xl">
        <span>{code}</span>
        <span>{units}</span>
      </div>

      {/* min-h keeps room for the stamp, so the card doesn't grow when it appears */}
      <div className="flex min-h-[4.5rem] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 pt-2 pb-4 sm:min-h-[5.5rem]">
        <h2 className="text-xl font-medium sm:text-2xl">{title}</h2>
        {(isEnrolled || isErasing) && enrolledOn && (
          <Stamp
            enrolledOn={enrolledOn}
            erasing={isErasing}
            onErased={() => setIsErasing(false)}
          />
        )}
      </div>

      <button
        type="button"
        onClick={handleClick}
        className={`mx-5 mt-auto mb-5 min-h-12 border-2 border-ink px-4 py-2 text-lg font-bold transition-colors focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-rule active:translate-y-px sm:min-h-14 sm:text-xl short:mb-4 short:min-h-11 ${
          isEnrolled ? "bg-field text-ink hover:bg-paper" : "bg-ink text-white hover:bg-rule"
        }`}
      >
        {isEnrolled ? "Enrolled (Click to Drop)" : "Enroll Now"}
      </button>
    </article>
  );
}
