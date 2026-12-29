"use client";

import { useEffect, useState } from "react";
import { yearsOfExperience } from "@/lib/experience-years";

/** Years of experience, counted from the job dates in the visitor's browser. */
export function YearsExperience() {
  const [years, setYears] = useState(() => yearsOfExperience());
  useEffect(() => setYears(yearsOfExperience()), []);
  return <span suppressHydrationWarning>{years}</span>;
}
