"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

// Shared state for the enrolled-units total: which courses are enrolled
// and how many units each one carries. Every CourseCard reports here.
interface LoadContextValue {
  enrolledUnits: Record<string, number>; // course code -> units
  setCourseEnrolled: (code: string, units: number, enrolled: boolean) => void;
}

const LoadContext = createContext<LoadContextValue | null>(null);

export default function LoadProvider({ children }: { children: ReactNode }) {
  const [enrolledUnits, setEnrolledUnits] = useState<Record<string, number>>({});

  function setCourseEnrolled(code: string, units: number, enrolled: boolean) {
    setEnrolledUnits((current) => {
      const next = { ...current };
      if (enrolled) {
        next[code] = units;
      } else {
        delete next[code];
      }
      return next;
    });
  }

  return (
    <LoadContext.Provider value={{ enrolledUnits, setCourseEnrolled }}>
      {children}
    </LoadContext.Provider>
  );
}

export function useLoad() {
  return useContext(LoadContext);
}
