import Anthropic from "@anthropic-ai/sdk";
import type { AnalysisResult } from "./types";

const SYSTEM_PROMPT = `You are an expert career coach and resume strategist. You analyze resumes against job postings with precision and honesty. You never fabricate experience or inflate qualifications. You give specific, actionable advice grounded entirely in what the user has actually done. Always respond with valid JSON only — no markdown, no preamble, no explanation outside the JSON.`;

function buildUserMessage(resumeText: string, jobPostingText: string): string {
  return `I am going to give you my resume and a job posting. Analyze them and return a JSON object with exactly these three keys:

1. "relevanceMap": An array of objects, each with:
   - "experience": a specific experience, skill, or accomplishment from my resume (quote or closely paraphrase it)
   - "relevance": "high" | "medium" | "supporting"
   - "reason": 1–2 sentences explaining exactly why this experience is relevant to this role
   Rank from highest to lowest relevance. Include at least 5 items and no more than 10.

2. "optimizedResume": A string containing a fully rewritten version of my resume, optimized for this specific role. Rules:
   - Lead with a 2–3 sentence professional summary tailored to this role
   - Reorder bullet points within each role to lead with the most relevant achievements
   - Tighten all language: remove filler words, make every bullet start with a strong past-tense action verb, quantify wherever the original has numbers
   - Naturally incorporate keywords from the job posting where they genuinely apply
   - Do NOT invent new experiences, skills, tools, or metrics that are not in the original resume
   - Preserve all dates, company names, titles, and factual details exactly

3. "gapAnalysis": An object with:
   - "gaps": an array of objects, each with:
     - "gap": name of the missing skill, experience, or qualification
     - "priority": "critical" | "moderate" | "minor"
     - "reason": 1–2 sentences on why this gap matters and how likely it is to be a screening factor
   - "oneWeekPlan": an object with:
     - "focus": the 1–2 critical gaps this plan targets (string)
     - "projectApproach": "extend_existing" | "build_new"
     - "projectDescription": 2–3 sentences describing what to build and what it will demonstrate
     - "days": an array of 7 objects, each with:
       - "day": number (1–7)
       - "tasks": array of 2–4 specific task strings for that day

Here is my resume:
<resume>
${resumeText}
</resume>

Here is the job posting:
<job_posting>
${jobPostingText}
</job_posting>

Return only valid JSON. No markdown fences. No commentary.`;
}

export async function analyzeResumeAndJob(
  resumeText: string,
  jobPostingText: string
): Promise<AnalysisResult> {
  const client = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4000,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: buildUserMessage(resumeText, jobPostingText),
      },
    ],
  });

  const rawText =
    response.content
      ?.filter((block): block is { type: "text"; text: string } => block.type === "text")
      .map((b) => b.text)
      .join("") ?? "";

  console.log("[Claude raw response]", rawText);

  try {
    // TODO: Consider runtime-validating parsed object against AnalysisResult shape (e.g. zod) instead of trust-cast.
    const parsed = JSON.parse(rawText) as AnalysisResult;
    return parsed;
  } catch {
    const preview = rawText.slice(0, 500);
    throw new Error(
      `Failed to parse Claude response as JSON. First 500 chars: ${preview}`
    );
  }
}
