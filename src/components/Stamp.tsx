interface StampProps {
  erasing: boolean; // true after a drop, while the eraser rubs the mark out
  onErased: () => void; // called once the erase animation has finished
}

// The ENROLLED stamp. CourseCard shows it while the course is enrolled and,
// after a drop, until the eraser has rubbed it out.
export default function Stamp({ erasing, onErased }: StampProps) {
  return (
    <span aria-hidden="true" className="relative -rotate-6">
      {/* The mark left on the card. It appears the moment the rubber stamp touches down,
          and is wiped away from left to right while erasing. */}
      <span
        onAnimationEnd={() => {
          if (erasing) onErased();
        }}
        className={`block border-[5px] border-double border-stamp px-3 py-0.5 font-narrow text-lg font-bold tracking-[0.12em] text-stamp sm:text-3xl ${
          erasing ? "motion-safe:animate-stamp-erase motion-reduce:animate-stamp-fade" : "motion-safe:animate-stamp-ink"
        }`}
      >
        ENROLLED
      </span>

      {/* The rubber stamp: it drops onto the mark, presses down, and lifts away.
          opacity-0 keeps it hidden when the viewer asks for reduced motion. */}
      {!erasing && (
        <span className="pointer-events-none absolute inset-0 origin-bottom opacity-0 motion-safe:animate-stamp-press">
          {/* Handle: a grip on top of a neck */}
          <span className="absolute bottom-full left-1/2 flex w-[40%] -translate-x-1/2 flex-col items-center">
            <span className="h-3 w-full bg-ink sm:h-4" />
            <span className="h-6 w-[35%] bg-ink sm:h-8" />
          </span>
          {/* Block, with the red rubber face along its bottom edge */}
          <span className="absolute inset-0 border-b-[6px] border-stamp bg-ink" />
        </span>
      )}

      {/* The eraser: it scrubs back and forth across the mark, left to right.
          Like the rubber stamp, it stays hidden when the viewer asks for reduced motion. */}
      {erasing && (
        // White rubber with an ink sleeve on top, standing on the mark. The animation
        // moves its left edge across the mark; -translate-x-1/2 centers it on that point.
        <span className="pointer-events-none absolute bottom-0 left-0 h-[170%] w-[24%] -translate-x-1/2 border-2 border-ink bg-field opacity-0 motion-safe:animate-eraser-scrub">
          <span className="absolute inset-x-0 top-0 h-[45%] bg-ink" />
        </span>
      )}
    </span>
  );
}
