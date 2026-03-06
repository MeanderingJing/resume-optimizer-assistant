"use client";

import type { GapAnalysis as GapAnalysisType } from "@/lib/types";

const PRIORITY_BADGE: Record<
  GapAnalysisType["gaps"][0]["priority"],
  string
> = {
  critical: "bg-red-600 text-white",
  moderate: "bg-orange-500 text-white",
  minor: "bg-slate-500 text-white",
};

export interface GapAnalysisProps {
  data: GapAnalysisType;
}

export default function GapAnalysis({ data }: GapAnalysisProps) {
  const gaps = Array.isArray(data?.gaps) ? data.gaps : [];
  const oneWeekPlan = data?.oneWeekPlan;
  const days = Array.isArray(oneWeekPlan?.days) ? oneWeekPlan.days : [];

  const handleDownloadMd = () => {
    const lines: string[] = [
      "# Gap Analysis",
      "",
      "## Gaps",
      ...gaps.map(
        (g) => `- **${g.gap}** (${g.priority})\n  ${g.reason}`
      ),
      "",
      "## One-Week Plan",
      "",
      `**Focus:** ${oneWeekPlan?.focus ?? ""}`,
      "",
      `**Approach:** ${(oneWeekPlan?.projectApproach ?? "").replace("_", " ")}`,
      "",
      oneWeekPlan?.projectDescription ?? "",
      "",
      "### Day-by-day",
      ...days.map((d) => {
        const dayHeader = `### Day ${d.day}`;
        const taskList = d.tasks.map((t) => `- ${t}`).join("\n");
        return `${dayHeader}\n${taskList}`;
      }),
    ];
    const md = lines.join("\n");
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "gap-analysis-plan.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-serif text-2xl text-slate-800">
          Gap Analysis & Action Plan
        </h2>
        <button
          type="button"
          onClick={handleDownloadMd}
          className="px-3 py-1.5 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          Download Plan (.md)
        </button>
      </div>

      <div className="space-y-3">
        {gaps.map((g, i) => (
          <div
            key={`${g.gap}-${i}`}
            className="bg-white rounded-lg shadow-md border border-slate-200 p-4"
          >
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="font-semibold text-slate-900">{g.gap}</span>
              <span
                className={`text-xs font-medium px-2 py-0.5 rounded ${PRIORITY_BADGE[g.priority]}`}
              >
                {g.priority}
              </span>
            </div>
            <p className="text-slate-600 text-sm">{g.reason}</p>
          </div>
        ))}
      </div>

      <div>
        <h3 className="font-serif text-lg text-slate-800 mb-2">One-Week Plan</h3>
        <div className="rounded-lg bg-blue-50 border border-blue-200 p-4 text-slate-800 text-sm mb-6">
          {oneWeekPlan?.projectDescription ?? ""}
        </div>
        <div className="space-y-4">
          {[...days]
            .sort((a, b) => a.day - b.day)
            .map((d) => (
              <div key={d.day} className="flex gap-4">
                <div className="shrink-0 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                  {d.day}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-800 mb-1">Day {d.day}</p>
                  <ul className="list-disc list-inside text-slate-600 text-sm space-y-1">
                    {(d.tasks ?? []).map((task, i) => (
                      <li key={i}>{task}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
