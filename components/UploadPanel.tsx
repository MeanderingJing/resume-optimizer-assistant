"use client";

import { useCallback, useState } from "react";

const ACCEPT = ".pdf,.docx";
const ALLOWED_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export interface UploadPanelProps {
  onAnalyze: (resume: File, jobPosting: string) => void;
  isAnalyzing: boolean;
  fileError?: string;
}

export default function UploadPanel({
  onAnalyze,
  isAnalyzing,
  fileError,
}: UploadPanelProps) {
  const [file, setFile] = useState<File | null>(null);
  const [jobPosting, setJobPosting] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [localFileError, setLocalFileError] = useState<string | null>(null);

  const validateFile = useCallback((f: File): string | null => {
    if (!ALLOWED_TYPES.includes(f.type)) {
      return "Please upload a PDF or DOCX file only.";
    }
    return null;
  }, []);

  const handleFile = useCallback(
    (f: File | null) => {
      setLocalFileError(null);
      if (!f) {
        setFile(null);
        return;
      }
      const err = validateFile(f);
      if (err) {
        setLocalFileError(err);
        setFile(null);
        return;
      }
      setFile(f);
    },
    [validateFile]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);
      const f = e.dataTransfer.files?.[0];
      if (f) handleFile(f);
    },
    [handleFile]
  );

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  }, []);

  const onInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0];
      handleFile(f ?? null);
    },
    [handleFile]
  );

  const canSubmit =
    file && jobPosting.trim().length >= 100 && !isAnalyzing && !fileError && !localFileError;

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!file || !jobPosting.trim()) return;
      onAnalyze(file, jobPosting.trim());
    },
    [file, jobPosting, onAnalyze]
  );

  const displayError = fileError ?? localFileError;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Resume (PDF or DOCX)
        </label>
        <div
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          className={`
            border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
            ${file ? "border-green-500 bg-green-50" : ""}
            ${!file && dragActive ? "border-blue-500 bg-blue-500/10" : ""}
            ${!file && !dragActive ? "border-slate-500 hover:border-slate-400" : ""}
            ${displayError ? "!border-red-400 !bg-red-500/10" : ""}
          `}
        >
          <input
            type="file"
            accept={ACCEPT}
            onChange={onInputChange}
            className="hidden"
            id="resume-upload"
            disabled={isAnalyzing}
          />
          <label htmlFor="resume-upload" className="cursor-pointer block">
            {file ? (
              <span className="flex flex-col items-center gap-2">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-green-100 text-green-600" aria-hidden>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="font-medium text-slate-800">{file.name}</span>
                <span className="text-sm text-slate-500">{(file.size / 1024).toFixed(1)} KB · Click or drop to replace</span>
              </span>
            ) : (
              <span className="text-slate-500">
                Drag and drop your resume here, or click to browse
              </span>
            )}
          </label>
        </div>
        {displayError && (
          <p className="mt-2 text-sm text-red-400">{displayError}</p>
        )}
      </div>

      <div>
        <label htmlFor="job-posting" className="block text-sm font-medium text-slate-300 mb-2">
          Job posting
        </label>
        <textarea
          id="job-posting"
          value={jobPosting}
          onChange={(e) => setJobPosting(e.target.value)}
          placeholder="Paste the full job posting here..."
          className="w-full min-h-[200px] rounded-lg border border-slate-600 bg-slate-800/50 text-white placeholder-slate-500 p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          disabled={isAnalyzing}
        />
        {jobPosting.trim().length > 0 && jobPosting.trim().length < 100 && (
          <p className="mt-1 text-sm text-amber-400">
            Job posting must be at least 100 characters.
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={!canSubmit}
        className="w-full sm:w-auto px-6 py-3 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isAnalyzing ? (
          <>
            <svg
              className="animate-spin h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Analyzing...
          </>
        ) : (
          "Analyze My Resume"
        )}
      </button>
    </form>
  );
}
