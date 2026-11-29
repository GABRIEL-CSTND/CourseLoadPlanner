# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The app's author, a Computer Engineering student at CIT-U, presenting a finals-exam project for CPEPE361 (Software Development 1). Inside the app, the user is a CPE student planning a first-semester load: enrolling in and dropping courses while watching the total units. The people who judge it are the course teacher, who grades the live site from the link in the student's PDF, and the class, who watch it projected during a 2–3 minute live demo on Thursday, December 3, 2026.

## Product Purpose

Course Load Planner shows four CIT-U CPE courses as cards. Each card can be enrolled in or dropped on its own, and a load summary adds up the enrolled units. It exists to meet the finals assignment (the lecture's "2-File Next.js Challenge"): list rendering with `.map()`, a typed Client Component card with `useState`, one personal feature (the enrolled-units total), a responsive layout, and a public deployment. Success means full rubric credit and a live demo where enrolling, dropping and the units total are obvious on a projector and the student can explain the code.

## Operating Context

- Primary viewing scene (confirmed): projected in a classroom during the live demo, while the student clicks Enroll and Drop and points at the code.
- The teacher also opens the public URL to grade. The rubric checks phone and desktop layouts for horizontal scrolling and readable, easy-to-use controls.
- Deployed on Vercel at https://course-load-planner.vercel.app (`/` redirects to `/courses`).

## Capabilities and Constraints

- Next.js 16 App Router, TypeScript, Tailwind CSS 4.
- Fixed by the rubric: `src/app/courses/page.tsx` stays a Server Component that holds four course objects with unique IDs (c1–c4), renders them with `.map()` and `key={course.id}`, and passes `code`, `title` and `units` as props. `src/components/CourseCard.tsx` is a `"use client"` component with a TypeScript interface, its own `useState(false)`, and a ternary that switches the button label between exactly "Enroll Now" and "Enrolled (Click to Drop)".
- Personal feature: the enrolled-units total (`LoadProvider` React Context plus `LoadSummary` using `.reduce()`).
- State lives in memory only. Refreshing resets everything; there is no database and no login.
- Course data, from the lecture's final slide: CPEPE361 Software Dev 1 (3 units), CPE363 Software Design (3), ES085 Computer Prog 2 (2), CPE463 Computer Arch (4). 12 units in total.
- The student must be able to explain every file in the demo, so styling stays plain, readable code: no canvas, WebGL or animation libraries.
- Wording on the page may change (confirmed), but the course data and button labels may not.
- It is a student project, not an official CIT-U page. It names CIT-U Computer Engineering as context but must not use the university's logo or present itself as official.

## Brand Commitments

- Name: Course Load Planner (from the assignment brief).

## Evidence on Hand

- Assignment brief and rubric: `../finals-lecture-exam-course-load-planner.pdf`.
- Lecture deck with the Slide N skeleton and course data: `../js_to_next_js_lecture_deck.html`.
- No schedules, instructors, rooms, sections or prerequisites exist for these courses. Never invent them.

## Product Principles

1. The rubric's required parts (the cards, the buttons with their exact labels, the units total) are the stars. Nothing decorative competes with them or buries them.
2. Readable from the back of a classroom: every state change must be visible at projector distance.
3. Serious enough for a graded submission, distinctive enough not to look like a stock template.
4. Every line of styling must be something the student can explain.

## Accessibility & Inclusion

Contrast and type size must survive a washed-out classroom projector. Controls stay keyboard- and touch-usable, with targets of at least 44px.
