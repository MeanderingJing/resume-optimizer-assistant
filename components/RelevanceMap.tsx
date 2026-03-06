"use client";

import type { RelevanceItem } from "@/lib/types";

const RELEVANCE_BADGE: Record<
  RelevanceItem["relevance"],
  string
> = {
  high: "bg-green-600 text-white",
  medium: "bg-amber-500 text-slate-900",
  supporting: "bg-slate-500 text-white",
};

export interface RelevanceMapProps {
  items: RelevanceItem[];
}

export default function RelevanceMap({ items }: RelevanceMapProps) {
  const list = Array.isArray(items) ? items : [];
  const ordered = [...list].sort((a, b) => {
    const order = { high: 0, medium: 1, supporting: 2 };
    return order[a.relevance] - order[b.relevance];
  });

  return (
    <section className="space-y-4">
      <h2 className="font-serif text-2xl text-slate-800">Your Strongest Matches</h2>
      <div className="space-y-3">
        {ordered.map((item, i) => (
          <div
            key={`${String(item.experience ?? "").slice(0, 40)}-${i}`}
            className="bg-white rounded-lg shadow-md border border-slate-200 p-4"
          >
            <p className="font-semibold text-slate-900 mb-1">{item.experience}</p>
            <span
              className={`inline-block text-xs font-medium px-2 py-0.5 rounded ${RELEVANCE_BADGE[item.relevance]}`}
            >
              {item.relevance}
            </span>
            <p className="text-slate-600 text-sm mt-2">{item.reason}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
