---
name: Course Load Planner
description: A registrar's study-load form on green security paper, with ruled subject fields, form ink, and one red ENROLLED stamp.
colors:
  rule: "#2f5d50"
  stamp: "#c8102e"
  paper: "#e7f0e8"
  field: "#f7faf7"
  ink: "#1c2321"
  soft: "#4b5a55"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "4rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
  numeral-total:
    fontFamily: "Archivo Narrow, Archivo, system-ui, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "'tnum'"
  numeral-code:
    fontFamily: "Archivo Narrow, Archivo, system-ui, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 700
    lineHeight: 1.111
    fontFeature: "'tnum'"
  stamp:
    fontFamily: "Archivo Narrow, Archivo, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.12em"
  stamp-date:
    fontFamily: "Archivo Narrow, Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.2em"
    fontFeature: "'tnum'"
  headline:
    fontFamily: "Archivo Narrow, Archivo, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.333
    letterSpacing: "0.08em"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.333
  button:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.556
  label:
    fontFamily: "Archivo Narrow, Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.429
    letterSpacing: "0.1em"
rounded:
  none: "0px"
spacing:
  tick-gap: "4px"
  caption-pad: "8px"
  field-inset: "20px"
  field-gap: "20px"
  section-gap: "24px"
  header-inset: "28px"
  page-gutter: "32px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "8px 16px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.rule}"
    textColor: "{colors.white}"
  button-outline:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "8px 16px"
    height: "56px"
  button-outline-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  form-header:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  subject-field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  field-caption:
    textColor: "{colors.soft}"
    typography: "{typography.label}"
    padding: "8px 20px"
  stamp:
    textColor: "{colors.stamp}"
    typography: "{typography.stamp}"
    rounded: "{rounded.none}"
    padding: "2px 12px 4px"
  total-units-foot:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "20px 0px"
  tick-box:
    backgroundColor: "{colors.field}"
    rounded: "{rounded.none}"
    size: "24px"
  tick-box-filled:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.none}"
    size: "24px"
---

# Design System: Course Load Planner

## Overview

**Creative North Star: "The Registrar's Study-Load Form"**

The planner looks like the study-load form a registrar hands a student at enrollment. The page is pale green security paper with a faint crosshatch. The title and semester sit in a framed header, each subject sits in its own ruled field, and the Total Units line closes the form at the bottom of the screen. Clicking Enroll Now brings a rubber stamp down that marks the subject ENROLLED in red with the enrollment date, and fills tick boxes in the total, so the whole story reads from the back of a classroom without explanation.

Everything is flat and printed: square corners, 2px green frames, a 1px rule under each caption strip, double lines for the form's two official marks, and no shadows. Hierarchy comes from size and weight in one type family in two widths (Archivo for words, Archivo Narrow for captions and figures) and from a single color moment, the red stamp. Sizes are set for a classroom projector: large codes and totals, buttons at least 44px tall, and a compact mode for short screens so the whole form fits one 1280x720 frame.

The system rejects the usual planner look of floating white cards over a progress bar. It borrows the look of a registration form but stays a student planner: no university logo and nothing that makes it look like an official university document.

**Key Characteristics:**
- Pale green security paper with a faint diagonal crosshatch is the only texture.
- 2px green frames, 1px caption rules and square corners on every box.
- Green marks what the form prints; ink marks what the student fills in.
- One red, used only by the ENROLLED stamp: a rubber stamp drops onto the field, presses, and lifts away, leaving the dated mark. Dropping the subject scrubs the mark away with an eraser.
- Archivo Narrow with tabular numerals for captions, codes and totals; Archivo for words.
- A sticky Total Units foot that counts units in square tick boxes.

## Colors

A printed-form palette: green security paper and green rules, near-black form ink, and one rubber-stamp red.

### Primary
- **Registrar Green** (#2f5d50): Every printed line of the form: the 2px frames around the header and the subject fields, the 2px divider between the header's cells, the 1px rule under each caption strip, the 6px double rule over the Total Units foot, the borders of the tick boxes, and the faint crosshatch on the page (at 6% opacity). It also draws the 3px keyboard focus outline, the text-selection highlight and the scrollbar thumb, and fills the Enroll Now button on hover. It measures 7.13:1 against Blank Field.

### Secondary
- **Rubber-Stamp Red** (#c8102e): The ENROLLED stamp only: the mark's letters and 5px double border, and the rubber face of the stamp that presses it. It measures 5.60:1 against Blank Field.

### Neutral
- **Security Paper** (#e7f0e8): The page ground under the crosshatch, the solid band of the Total Units foot, the hover fill of the outline button, and the scrollbar track.
- **Blank Field** (#f7faf7): The inside of every framed box: the header, the subject fields, the outline button and the empty tick boxes. It is also the eraser's rubber. One tone lighter than the paper, it reads as the blank space of a form.
- **Form Ink** (#1c2321): Main text, the Enroll Now button fill, the 2px border of every button, the frame of an enrolled field, filled tick boxes, the body of the rubber stamp, and the eraser's outline and sleeve. It measures 15.23:1 against Blank Field.
- **Faded Ink** (#4b5a55): Secondary text: the field captions, the school line in the header, the sentence under TOTAL UNITS, and "of 12". It is tinted toward the green, never a plain gray, and measures 6.90:1 against Blank Field and 6.23:1 against Security Paper.
- **Reverse White** (#ffffff): Text on the Enroll Now button and on the text-selection highlight. It measures 16.01:1 on Form Ink and 7.49:1 on Registrar Green (the hover fill).

### Named Rules
**The One Stamp Rule.** Rubber-Stamp Red appears only on the ENROLLED stamp: the mark's letters and double border, and the rubber face of the stamp that presses it. Nothing else is red: not buttons, not the total, not the tick boxes, not hover or focus states.

**The Printed-and-Filled Rule.** Registrar Green is what the form prints: frames, rules, empty tick boxes and the focus ring. Form Ink is what the student fills in: the values, the Enroll Now button, the frame of an enrolled field, and filled tick boxes. Enrolling moves a mark from green to ink.

## Typography

**Display Font:** Archivo (with system-ui, sans-serif)
**Body Font:** Archivo (with system-ui, sans-serif)
**Label/Mono Font:** Archivo Narrow (with Archivo, system-ui, sans-serif), a condensed sans for captions and figures; the system has no monospace.

**Character:** One grotesque in two widths. Extra-bold Archivo gives the title the weight of a printed form heading, and its condensed sibling, Archivo Narrow, packs captions, codes and totals into tight columns like a registration printout. Both are self-hosted with @fontsource: Archivo 400, 500, 700 and 800, and Archivo Narrow 400, 600 and 700.

### Hierarchy
Sizes read phones, then 640px and wider, then short screens (640px or wider but 800px or shorter) where they differ. The tokens hold the 640px-and-wider size.
- **Display** (Archivo 800; 36px, 64px, 48px; line-height 1; -0.025em; balanced wrapping): The "Course Load Planner" title in the header's left cell. Once per page.
- **Total Numeral** (Archivo Narrow 700; 48px, 72px, 60px; line-height 1; tabular numerals): The enrolled-units total in the Total Units foot.
- **Code Numeral** (Archivo Narrow 700; 36px, 52px, 36px; line-height 1.11; tabular numerals): Each subject's code and unit count.
- **Stamp** (Archivo Narrow 700; 18px, then 30px from 640px including short screens; line-height 1; 0.12em; uppercase): The word ENROLLED on the stamp.
- **Stamp Date** (Archivo Narrow 700; 12px, then 16px from 640px; line-height 1; 0.2em; uppercase; tabular numerals): The enrollment date under ENROLLED, for example DEC 03 2026.
- **Headline** (Archivo Narrow 700; 20px, 24px; 0.08em; uppercase): The TOTAL UNITS heading. The "1st Semester" line in the header uses the same face and sizes with no tracking, and "of 12" uses it at 18px, then 24px, in Faded Ink.
- **Title** (Archivo 500; 20px, 24px; line-height 1.4, then 1.33): Subject names.
- **Button** (Archivo 700; 18px, 20px): Button labels.
- **Body** (Archivo 400; 14px, 18px; line-height 1.43, then 1.56; Faded Ink): The sentence under TOTAL UNITS that lists the enrolled subjects. The header's school line is Archivo Narrow 400 at 16px in Faded Ink.
- **Label** (Archivo Narrow 600; 14px at every size; 0.1em; uppercase; Faded Ink): The SUBJECT CODE and UNITS captions.

### Named Rules
**The Narrow Figures Rule.** Archivo Narrow sets every caption and every figure that stands alone: subject codes, unit counts, the total and the semester line. Codes, unit counts and the total also use tabular numerals, so they line up like a printed column. Words stay in Archivo: the title, subject names, the summary sentence and button labels.

**The Caption Rule.** Uppercase with open tracking (0.08em to 0.12em) is kept for field captions, the TOTAL UNITS heading and the stamp. A caption names the value in its own ruled strip; it never sits above a heading as a label for it.

## Layout

The page is one form in a single centered column, at most 1152px wide, with 16px side gutters on phones and 32px from 640px. The top padding is 24px on phones, 40px from 640px and 16px on short screens. The form has three parts stacked with one shared gap (20px on phones, 24px from 640px, 16px on short screens): the framed header, the subject fields, and the Total Units foot. Every space is a multiple of 4px (Tailwind's 0.25rem step).

- **Header:** on phones the title cell sits above the semester cell, divided by a 2px rule. From 640px the two cells sit side by side, the title cell taking the free width and the semester cell sized to its text, divided by a 2px vertical rule. Between 640px and 1023px the 64px title wraps to two or three balanced lines.
- **Subject fields:** one column below 1024px and a 2x2 grid from 1024px. The gap between fields is 16px on phones and short screens and 20px from 640px.
- **Inside a field:** content sits 20px in from the frame. The caption strip has 8px of padding above and below (4px on short screens). The value row has 16px above it (8px on short screens). The name row has 8px above and 16px below. The button sits 20px from the sides and the bottom (16px from the bottom on short screens).
- **Foot:** sticky at the bottom of the viewport, so the total stays in view while the fields scroll under it. The heading and sentence sit on the left and the total on the right, aligned along the bottom (16px apart on phones, 32px from 640px), with the tally 8px below. Its padding is 16px above and below on phones, 20px from 640px, and 8px on short screens.
- **Short screens:** a custom `short` variant applies at (min-width: 40rem) and (max-height: 50rem), meaning 640px or wider but 800px or shorter, like a classroom projector. It sets the title to 48px, the codes to 36px, the total to 60px, "1st Semester" to 20px, the tick boxes to 20px and the buttons to 44px, and tightens the paddings and gaps above.

### Named Rules
**The Reserved Stamp Space Rule.** The row that holds the subject name keeps a minimum height (72px on phones, 88px from 640px) that fits the two-line dated stamp, so stamping a field never resizes it or moves its button.

**The Projector Fit Rule.** On screens at least 640px wide and at most 800px tall, spacing, the title, the codes and the total compact so all four fields and the Total Units foot fit a 1280x720 projector. The stamp never compacts.

## Elevation & Depth

The system is flat: no element has a box-shadow. Depth comes from printed devices instead: the 2px frames around boxes, the one-step tone change from the Security Paper ground (#e7f0e8) to Blank Field boxes (#f7faf7), and the 6px double rule along the top of the Total Units foot. The foot is sticky and sits above the scrolling fields (z-index 10) on a solid Security Paper band, so the fields pass under it cleanly with no shadow or blur.

### Named Rules
**The Flat Paper Rule.** Nothing casts a shadow. When something needs separating, it gets a frame, a rule, or the step from Security Paper to Blank Field.

## Shapes

Square corners and printed lines make up the whole form language.
- **Frames:** 2px solid Registrar Green around the header and each subject field; an enrolled field's frame turns Form Ink.
- **Inner rules:** a 2px rule divides the header's two cells (vertical from 640px, horizontal on phones), and a 1px rule closes each caption strip.
- **Buttons:** 2px Form Ink borders.
- **Double lines:** a 6px double rule (two 2px lines with a 2px gap) runs along the top of the Total Units foot like the total line of a ledger, and a 5px double border frames the stamp.
- **Tick boxes:** squares of 24px (20px on phones and short screens) with 2px green borders, 4px apart.
- **Tilt:** the stamp (the mark, the rubber stamp that presses it and the eraser that rubs it out) is turned -6°; nothing else is rotated.
- **Crosshatch:** two layers of 1px Registrar Green lines at 6% opacity, every 8px, one at 45° and one at -45°, on the page ground only.

Apart from the double rule over the foot, a line on just one side of a box appears only as one of the inner rules above.

### Named Rules
**The Square Corner Rule.** Every corner is square (0px): frames, buttons, tick boxes and the stamp.

**The Double Line Rule.** A double line marks the form's two official marks: the 6px green rule over the Total Units foot and the 5px red border of the stamp. Nothing else uses one.

## Components

### Buttons
Blunt, printed and full width, like the action box at the bottom of a form field.
- **Shape:** square corners (0px) with a 2px Form Ink border. Each button spans its field, 20px in from both sides.
- **Primary, for "Enroll Now":** Form Ink fill and a Reverse White label in Archivo Bold at 20px (18px on phones). At least 56px tall (48px on phones, 44px on short screens), with 8px 16px padding.
- **Outline, for "Enrolled (Click to Drop)":** the same box with a Blank Field fill and a Form Ink label. It replaces the primary button once the subject is enrolled.
- **Hover / Focus / Active:** on devices that can hover, the primary fill turns Registrar Green and the outline fill turns Security Paper, with a 150ms color transition. Keyboard focus draws a 3px solid Registrar Green outline 3px outside the border. Pressing moves the button down 1px.

### Cards / Containers
Ruled boxes on a printed form, not floating cards.
- **Corner Style:** square (0px).
- **Background:** Blank Field (#f7faf7) on the Security Paper ground.
- **Shadow Strategy:** none; see Elevation & Depth.
- **Border:** 2px solid Registrar Green, which turns Form Ink when the subject is enrolled.
- **Internal Padding:** 20px at the sides; see Layout for the spacing between rows.
- **Subject field:** a caption strip (SUBJECT CODE on the left, UNITS on the right, closed by a 1px green rule), then the value row (code and unit count in Code Numeral at opposite ends, sharing a baseline), then the name row (the subject name in Title, with the stamp on the right once enrolled), then the button.
- **Form header:** the same 2px green frame on Blank Field, split into a title cell (Display) and a semester cell ("1st Semester" over "CIT-U Computer Engineering · Study load"). Both cells are padded 28px at the sides from 640px (20px on phones); the title cell has 24px above and below (16px on phones, 12px on short screens), and the semester cell 12px (8px on short screens).

### ENROLLED Stamp
The signature mark: a rubber stamp presses it onto the field on every enroll (`src/components/Stamp.tsx`).
- **Style:** two centered lines of Rubber-Stamp Red in Archivo Narrow Bold, like a registrar's date stamp: ENROLLED in Stamp (30px from 640px, 18px on phones), and 2px below it the enrollment date in Stamp Date (16px from 640px, 12px on phones). Both sit inside a 5px double Rubber-Stamp Red border with 2px 12px 4px padding and square corners, turned -6°. The mark is 64px tall from 640px and 48px on phones.
- **Date:** CourseCard records `new Date()` when the subject is enrolled (enrolling again records a new date). The stamp formats it with `toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })`, drops the comma and uppercases it, giving "DEC 03 2026".
- **Rubber stamp:** drawn in Form Ink with square corners and turned -6° with the mark: a block exactly the size of the mark with a 6px Rubber-Stamp Red rubber face along its bottom edge, and a handle centered above it (a grip 40% of the block's width, 12px tall, then 16px from 640px, on a neck 35% of the grip's width, 24px tall, then 32px from 640px).
- **Placement:** to the right of the subject name; it wraps below the name when the row is too narrow.
- **Motion:** one 600ms press. The rubber stamp falls 72px, speeding up, and touches the card at 210ms, squashes to scale(1.02, 0.94) from its bottom edge, then lifts back up with ease-out and fades out by 552ms. The mark appears the moment the rubber stamp touches down, so lifting the stamp reveals it. The animation plays only when the viewer has not asked for reduced motion; otherwise the mark simply appears and the rubber stamp never shows.
- **Eraser:** a Blank Field rubber block with a 2px Form Ink outline and a Form Ink sleeve over its top 45%, square corners, 24% of the mark's width and 150% of its height, standing on the mark's bottom edge and turned -6° with it.
- **Erase motion (on drop):** one 600ms erase. The eraser fades in at the mark's left end and scrubs left to right in three strokes, each going forward and then back a little. Its center stops at 32%, 58%, 84% and then 100% of the mark's width. A clip-path wipes the mark away behind it, following the eraser forward and holding still while the eraser moves back. When the erase ends, the stamp is removed. The button label, the field's frame and the total change immediately; only the mark lingers while it is erased. With reduced motion there is no eraser, and the mark fades out in 200ms instead.
- **Accessibility:** hidden from screen readers, because the button label already says "Enrolled".
- **Short screens:** keeps its full size: 30px for ENROLLED and 16px for the date.

### Total Units Foot and Unit Tally
The foot of the form, which adds itself up.
- **Band:** sticky at the bottom of the viewport, with a Security Paper fill and a 6px double Registrar Green rule along the top. It shares the page column and has no side padding of its own.
- **Left:** TOTAL UNITS in Headline, then a Body sentence in Faded Ink that lists the enrolled codes ("2 of 4 subjects: CPEPE361, CPE463") or says "No subjects enrolled yet."
- **Right:** the total in Total Numeral with "of 12" beside it in Faded Ink, sharing a baseline.
- **Tally:** one square tick box per unit on offer (12 here), 24px from 640px (20px on phones and short screens), 4px apart, each with a 2px Registrar Green border on Blank Field. Boxes fill with Form Ink from the left as units are enrolled, with a 150ms color transition.
- **Accessibility:** the heading, sentence and total form a polite live region, so screen readers hear the new total; the tally is hidden from them.

**The Tick Box Rule.** Units are counted in square tick boxes, one per unit on offer, filled from the left in Form Ink. They stay separate fixed squares, never a stretched progress bar.

## Do's and Don'ts

### Do:
- **Do** keep the page ground Security Paper (#e7f0e8) with its two crosshatch layers (1px Registrar Green lines at 6% opacity, every 8px, at 45° and -45°), and set every framed box on Blank Field (#f7faf7).
- **Do** frame boxes with 2px Registrar Green lines and square corners, and close each caption strip with a 1px green rule.
- **Do** move a mark from green to ink when the student acts: an enrolled field's frame turns Form Ink (#1c2321), and tick boxes fill with Form Ink.
- **Do** set codes, unit counts and the total in Archivo Narrow Bold with tabular numerals.
- **Do** keep every button at least 44px tall (48px on phones, 56px from 640px, 44px on short screens) with the 3px Registrar Green focus outline offset 3px.
- **Do** run the stamp animation only when reduced motion is not requested; with reduced motion the ENROLLED mark simply appears and the rubber stamp never shows, and on a drop the mark fades out instead of being erased.
- **Do** compact spacing, the title, the codes and the total on screens at least 640px wide and at most 800px tall, and keep the stamp at its full 30px there.

### Don't:
- **Don't** use Rubber-Stamp Red (#c8102e) for anything but the ENROLLED stamp: not buttons, totals, tick boxes, hover states or errors.
- **Don't** build the planner as floating white cards over a progress bar; subjects are ruled fields, and units are counted in square tick boxes.
- **Don't** add shadows or rounded corners; separation comes from frames, rules and the step from paper to field.
- **Don't** place a small uppercase label above a heading; uppercase captions only name the value in their own ruled strip.
- **Don't** give a box a thick line on one side as an accent; a one-sided line only divides cells inside a frame, closes a caption strip, or rules off the Total Units foot.
- **Don't** add color gradients or gradient text; the crosshatch's repeating 1px lines are the only gradient in the system.
- **Don't** tilt anything except the stamp (-6°), and don't use a double line anywhere except the stamp and the Total Units rule.
- **Don't** add a third font family; Archivo and Archivo Narrow cover every role, and a system display face never stands in for the title.
- **Don't** add the university's logo or anything that makes the page look like an official university document.
