export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { parseResume } from "@/lib/resumeParser";
import { analyzeResumeAndJob } from "@/lib/claudeService";

const PDF_MIME = "application/pdf";
const DOCX_MIME =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const MIN_JOB_POSTING_LENGTH = 100;

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    // TODO: Field names must match the client (UploadPanel sends "resume" and "jobPosting"); consider shared constants.
    const resumeFile = formData.get("resume");
    const jobPosting = formData.get("jobPosting");

    if (!resumeFile || !(resumeFile instanceof File)) {
      return NextResponse.json(
        { error: "Resume file is required." },
        { status: 400 }
      );
    }

    const mimeType = resumeFile.type;
    if (mimeType !== PDF_MIME && mimeType !== DOCX_MIME) {
      return NextResponse.json(
        {
          error: `Invalid file type. Use PDF or DOCX (got ${mimeType}).`,
        },
        { status: 400 }
      );
    }

    const jobPostingStr =
      typeof jobPosting === "string" ? jobPosting : jobPosting?.toString() ?? "";
    if (!jobPostingStr.trim() || jobPostingStr.trim().length < MIN_JOB_POSTING_LENGTH) {
      return NextResponse.json(
        {
          error: `Job posting must be at least ${MIN_JOB_POSTING_LENGTH} characters.`,
        },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await resumeFile.arrayBuffer());
    const resumeText = await parseResume(buffer, mimeType);
    const result = await analyzeResumeAndJob(resumeText, jobPostingStr.trim());

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "An unexpected error occurred.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
