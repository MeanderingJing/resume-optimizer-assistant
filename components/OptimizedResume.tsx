"use client";

export interface OptimizedResumeProps {
  text: string;
}

export default function OptimizedResume({ text }: OptimizedResumeProps) {
  const handleDownload = () => {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "optimized-resume.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-serif text-2xl text-slate-800">Optimized Resume</h2>
        <button
          type="button"
          onClick={handleDownload}
          className="px-3 py-1.5 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          Download .txt
        </button>
      </div>
      <div className="bg-white rounded-lg shadow-md border border-slate-200 p-6 overflow-x-auto">
        <pre className="font-mono text-sm text-slate-800 whitespace-pre-wrap">
          {text}
        </pre>
      </div>
    </section>
  );
}
