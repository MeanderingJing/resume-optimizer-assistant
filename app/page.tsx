"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import UploadPanel from "@/components/UploadPanel";
import LoadingState from "@/components/LoadingState";
import ErrorBanner from "@/components/ErrorBanner";
import RelevanceMap from "@/components/RelevanceMap";
import OptimizedResume from "@/components/OptimizedResume";
import GapAnalysis from "@/components/GapAnalysis";
import type { AnalysisResult } from "@/lib/types";

export default function Home() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleAnalyze = useCallback(async (resume: File, jobPosting: string) => {
    setIsAnalyzing(true);
    setError(null);
    setFileError(null);
    setResult(null);

    const formData = new FormData();
    formData.set("resume", resume);
    formData.set("jobPosting", jobPosting);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });
      const text = await res.text();
      let data: { error?: string } | AnalysisResult;
      try {
        data = JSON.parse(text) as { error?: string } | AnalysisResult;
      } catch {
        if (!res.ok) {
          setError(`Server error (${res.status}). The server may have returned an error page instead of JSON. Try again.`);
        } else {
          setError("Invalid response from server. Please try again.");
        }
        return;
      }

      if (!res.ok) {
        setError("error" in data && typeof data.error === "string" ? data.error : "Analysis failed.");
        return;
      }

      setResult(data as AnalysisResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error.");
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  useEffect(() => {
    if (result && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [result]);

  return (
    <main className="min-h-screen p-6 max-w-4xl mx-auto">
      <h1 className="font-serif text-3xl text-white mb-8">Resume Optimizer</h1>

      {error && (
        <div className="mb-6">
          <ErrorBanner message={error} onDismiss={() => setError(null)} />
        </div>
      )}

      <section className="bg-white rounded-lg shadow-md p-6 mb-8">
        <UploadPanel
          onAnalyze={handleAnalyze}
          isAnalyzing={isAnalyzing}
          fileError={fileError ?? undefined}
        />
      </section>

      {isAnalyzing && (
        <section className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="font-serif text-xl text-slate-800 mb-4">Analyzing...</h2>
          <LoadingState />
        </section>
      )}

      {result && (
        <div ref={resultsRef} className="space-y-10 animate-fade-in">
          <section className="bg-white rounded-lg shadow-md p-6">
            <RelevanceMap items={result.relevanceMap} />
          </section>
          <section className="bg-white rounded-lg shadow-md p-6">
            <OptimizedResume text={result.optimizedResume} />
          </section>
          <section className="bg-white rounded-lg shadow-md p-6">
            <GapAnalysis data={result.gapAnalysis} />
          </section>
        </div>
      )}
    </main>
  );
}
