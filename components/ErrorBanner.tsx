"use client";

export interface ErrorBannerProps {
  message: string;
  onDismiss: () => void;
}

export default function ErrorBanner({ message, onDismiss }: ErrorBannerProps) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-red-400/50 bg-red-950/60 text-red-200 px-4 py-3 flex items-start justify-between gap-4"
    >
      <p className="text-sm flex-1">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        className="shrink-0 text-red-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-red-400 rounded p-1"
        aria-label="Dismiss error"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
