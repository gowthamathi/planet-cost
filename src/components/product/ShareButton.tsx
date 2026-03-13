"use client";

import { useCallback, useState, type RefObject } from "react";

interface ShareButtonProps {
  cardRef: RefObject<HTMLDivElement | null>;
  score: number;
  categoryName: string;
}

export function ShareButton({ cardRef, score, categoryName }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleDownload = useCallback(async () => {
    if (!cardRef.current) return;
    try {
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(cardRef.current, {
        quality: 0.95,
        pixelRatio: 2,
      });
      const link = document.createElement("a");
      link.download = `planet-cost-${categoryName.toLowerCase()}-${score}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      // Fallback: copy URL
      handleCopyLink();
    }
  }, [cardRef, score, categoryName]);

  const handleCopyLink = useCallback(() => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  const handleShare = useCallback(async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Planet Cost: ${categoryName} scores ${score}/100`,
          text: `My ${categoryName.toLowerCase()} costs the planet ${score}/100. Check yours:`,
          url: window.location.href,
        });
      } catch {
        // User cancelled
      }
    } else {
      handleCopyLink();
    }
  }, [categoryName, score, handleCopyLink]);

  return (
    <div className="flex gap-2 w-full">
      <button
        onClick={handleShare}
        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-text-primary text-white rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
        </svg>
        Share
      </button>
      <button
        onClick={handleDownload}
        className="flex items-center justify-center gap-2 px-4 py-2.5 border border-border-subtle rounded-xl text-sm font-medium text-text-secondary hover:bg-surface-secondary transition-colors"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        Download
      </button>
      <button
        onClick={handleCopyLink}
        className="flex items-center justify-center gap-2 px-4 py-2.5 border border-border-subtle rounded-xl text-sm font-medium text-text-secondary hover:bg-surface-secondary transition-colors"
      >
        {copied ? "Copied!" : "Copy Link"}
      </button>
    </div>
  );
}
