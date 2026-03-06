export interface RelevanceItem {
  experience: string;
  relevance: "high" | "medium" | "supporting";
  reason: string;
}

export interface Gap {
  gap: string;
  priority: "critical" | "moderate" | "minor";
  reason: string;
}

export interface DayPlan {
  day: number;
  tasks: string[];
}

export interface OneWeekPlan {
  focus: string;
  projectApproach: "extend_existing" | "build_new";
  projectDescription: string;
  days: DayPlan[];
}

export interface GapAnalysis {
  gaps: Gap[];
  oneWeekPlan: OneWeekPlan;
}

export interface AnalysisResult {
  relevanceMap: RelevanceItem[];
  optimizedResume: string;
  gapAnalysis: GapAnalysis;
}
