import CourseCard from "@/components/CourseCard";
import LoadProvider from "@/components/LoadProvider";
import LoadSummary from "@/components/LoadSummary";

export default function CoursesPage() {
  // CIT-U CPE 1st Sem Load Dataset (from the lecture's final slide)
  const courses = [
    { id: "c1", code: "CPEPE361", title: "Software Dev 1", units: 3 },
    { id: "c2", code: "CPE363", title: "Software Design", units: 3 },
    { id: "c3", code: "ES085", title: "Computer Prog 2", units: 2 },
    { id: "c4", code: "CPE463", title: "Computer Arch", units: 4 },
  ];

  // Units of all courses combined, shown in the Total Units line.
  const totalUnits = courses.reduce((sum, course) => sum + course.units, 0);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pt-6 sm:px-8 sm:pt-10 short:pt-4">
      <header className="grid border-2 border-rule bg-field sm:grid-cols-[1fr_auto]">
        <h1 className="px-5 py-4 text-4xl leading-none font-extrabold tracking-tight text-balance sm:px-7 sm:py-6 sm:text-[4rem] short:py-3 short:text-5xl">
          Course Load Planner
        </h1>
        <div className="flex flex-col justify-center gap-1 border-t-2 border-rule px-5 py-3 font-narrow sm:border-t-0 sm:border-l-2 sm:px-7 short:py-2">
          <p className="text-xl font-bold sm:text-2xl short:text-xl">1st Semester</p>
          <p className="text-base text-soft">CIT-U Computer Engineering · Study load</p>
        </div>
      </header>

      <LoadProvider>
        <section
          aria-label="Courses"
          className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:gap-5 lg:grid-cols-2 short:mt-4 short:gap-4"
        >
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              code={course.code}
              title={course.title}
              units={course.units}
            />
          ))}
        </section>

        <LoadSummary courseCount={courses.length} totalUnits={totalUnits} />
      </LoadProvider>
    </main>
  );
}
