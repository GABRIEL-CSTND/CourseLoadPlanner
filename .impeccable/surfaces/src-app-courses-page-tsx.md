---
version: 1
slug: "src-app-courses-page-tsx"
primary_target: "src/app/courses/page.tsx"
related_targets: ["src/components/CourseCard.tsx","src/components/LoadSummary.tsx"]
---

# Surface brief: /courses

Scope: the single planner screen at `/courses` (`src/app/courses/page.tsx` with `CourseCard`, `LoadProvider`, `LoadSummary`). Visitor mode: Operate.

Audience and task: the class and teacher watching a projected live demo while the student enrolls in and drops courses and points at the code; the teacher also grades the live URL. Task: enroll in or drop each of the four courses and read the total units.

Constraints: rubric-fixed structure and labels (see PRODUCT.md), projector legibility, styling the student can explain, phone layout without horizontal scroll.

Memorable moment: clicking Enroll Now stamps the subject ENROLLED in red, and the Total Units line at the foot of the form adds it.

Unresolved: none.

## Direction contract

THESIS: The planner is the registrar's study-load form. Courses sit in ruled form fields, enrolling stamps them ENROLLED, and the Total Units line at the foot adds itself up. It refuses the category default of floating white SaaS cards over a progress bar.

OWN-WORLD: Security-paper green ground (#E7F0E8) with a faint crosshatch, near-black form ink (#1C2321), deep form-green rules (#2F5D50) in 2px frames and 1px inner rules, square corners, and one rubber-stamp red (#C8102E) used only for the ENROLLED stamp. Archivo for text; Archivo Narrow with tabular numerals for form labels, codes and numbers.

STORY: The class sees a study-load form with four subjects, watches each click stamp a subject ENROLLED and the total grow, and understands the planner without being told.

FIRST VIEWPORT: A framed form header with "Course Load Planner" at 64px in the left cell and the semester plus "CIT-U Computer Engineering · Study load" in the right cell. Below it, four subject fields in a 2x2 grid, each with SUBJECT CODE and UNITS labels over a 52px code and unit count, the subject name, and a full-width ink button. The Total Units line, a 12-box unit tally with the total at 72px, is the form's foot and stays pinned to the bottom of the viewport.

FORM: Certificate of Registration (study-load form), first of seven on my ordered list; seed:57624d7349c8d8a7. Signature move: the ENROLLED rubber stamp landing with one quick thud.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
