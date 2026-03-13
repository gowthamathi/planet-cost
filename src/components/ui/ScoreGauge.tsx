"use client";

import { getScoreColor, getScoreLabel } from "@/lib/constants";

interface ScoreGaugeProps {
  score: number;
  size?: number;
}

export function ScoreGauge({ score, size = 160 }: ScoreGaugeProps) {
  const color = getScoreColor(score);
  const label = getScoreLabel(score);
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  // Score fills a semicircle (half the circumference)
  const halfCircumference = circumference / 2;
  const offset = halfCircumference - (score / 100) * halfCircumference;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: size, height: size * 0.65 }}>
        <svg
          viewBox="0 0 100 60"
          className="w-full h-full overflow-visible"
        >
          {/* Background arc */}
          <path
            d="M 5 55 A 45 45 0 0 1 95 55"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Score arc */}
          <path
            d="M 5 55 A 45 45 0 0 1 95 55"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${halfCircumference}`}
            strokeDashoffset={offset}
            className="animate-score-fill"
            style={{
              transition: "stroke-dashoffset 0.8s ease-out, stroke 0.3s ease",
            }}
          />
        </svg>
        {/* Score number */}
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-0">
          <span
            className="font-mono text-4xl font-bold leading-none"
            style={{ color }}
          >
            {score}
          </span>
          <span className="text-xs text-text-muted mt-0.5">/ 100</span>
        </div>
      </div>
      <span
        className="text-xs font-medium px-2 py-0.5 rounded-full"
        style={{
          color,
          backgroundColor: `${color}15`,
        }}
      >
        {label}
      </span>
    </div>
  );
}
