# Course Load Planner

A small Next.js app for the CPEPE361 finals lecture exam. It shows four CIT-U CPE courses as cards. Each card can be enrolled in or dropped on its own, and a load summary adds up the units of the enrolled courses.

Live: https://course-load-planner.vercel.app/courses

## Where things are

- `src/app/courses/page.tsx`: the page (a Server Component). It stores the courses and renders one card per course with `.map()`.
- `src/components/CourseCard.tsx`: the card (a Client Component). It keeps its own `isEnrolled` state and switches the button label.
- `src/components/LoadProvider.tsx` and `src/components/LoadSummary.tsx`: the enrolled-units total (personal feature).
- `src/components/Stamp.tsx`: the red ENROLLED stamp with the enrollment date. It is pressed onto a card on enroll and rubbed out by an eraser on drop.
- `DESIGN.md`: the look of the app: colors, type, layout and the stamp animations.
- `next.config.ts`: sends visitors from `/` to `/courses`.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000/courses.
