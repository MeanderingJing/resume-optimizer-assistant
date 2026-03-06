"use client";

import { useEffect, useState } from "react";

const STEPS = [
  "Parsing your resume...",
  "Matching to job requirements...",
  "Building your action plan...",
];

export default function LoadingState() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActiveStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 1500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="space-y-4">
      {STEPS.map((label, i) => {
        const dotClass =
          i < activeStep
            ? "h-3 w-3 rounded-full shrink-0 bg-blue-500"
            : i === activeStep
              ? "h-3 w-3 rounded-full shrink-0 animate-pulse-dot bg-blue-500"
              : "h-3 w-3 rounded-full shrink-0 bg-slate-600";
        return (
          <div
            key={label}
            className="flex items-center gap-3 animate-fade-in"
            style={{ animationDelay: `${i * 200}ms` }}
          >
            <span className={dotClass} />
            <span className="text-slate-300">{label}</span>
          </div>
        );
      })}
    </div>
  );
}
