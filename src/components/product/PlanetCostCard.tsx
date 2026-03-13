"use client";

import { useRef } from "react";
import type { PlanetCostResult } from "@/lib/types";
import { formatNumber } from "@/lib/utils";
import { ScoreGauge } from "@/components/ui/ScoreGauge";
import { Pill, intensityToVariant } from "@/components/ui/Pill";
import { ConfidenceBadge } from "@/components/ui/ConfidenceBadge";
import { ShareButton } from "./ShareButton";

interface PlanetCostCardProps {
  result: PlanetCostResult;
  categoryName: string;
  punchline: string;
}

export function PlanetCostCard({
  result,
  categoryName,
  punchline,
}: PlanetCostCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const co2eVariant =
    result.co2e.kgPerYear > 500
      ? "red"
      : result.co2e.kgPerYear > 100
        ? "orange"
        : result.co2e.kgPerYear > 30
          ? "yellow"
          : "green";

  const energyVariant =
    result.energy.kwhPerYear > 1000
      ? "red"
      : result.energy.kwhPerYear > 200
        ? "orange"
        : result.energy.kwhPerYear > 50
          ? "yellow"
          : "green";

  return (
    <div
      ref={cardRef}
      className="bg-white rounded-2xl border border-border-subtle shadow-sm overflow-hidden"
    >
      {/* Header */}
      <div className="px-6 pt-6 pb-4 text-center border-b border-border-subtle bg-surface-secondary">
        <p className="text-xs text-text-muted uppercase tracking-wider mb-3">
          Planet Cost — {categoryName}
        </p>
        <ScoreGauge score={result.score} />
        <p className="text-sm text-text-secondary mt-3 italic max-w-xs mx-auto">
          &ldquo;{punchline}&rdquo;
        </p>
      </div>

      {/* 4 Metric Pills */}
      <div className="px-6 py-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Pill
            label="CO₂e"
            value={`${formatNumber(result.co2e.kgPerYear)} kg`}
            sublabel="per year"
            variant={co2eVariant}
          />
          <Pill
            label="Energy"
            value={
              result.energy.kwhPerYear > 0
                ? `${formatNumber(result.energy.kwhPerYear)} kWh`
                : "—"
            }
            sublabel="per year"
            variant={result.energy.kwhPerYear > 0 ? energyVariant : "neutral"}
          />
          <Pill
            label="Materials"
            value={result.materialsIntensity.toUpperCase()}
            variant={intensityToVariant(result.materialsIntensity)}
          />
          <Pill
            label="Waste Risk"
            value={result.wasteRisk.toUpperCase()}
            variant={intensityToVariant(result.wasteRisk)}
          />
        </div>
      </div>

      {/* Equivalences - "This equals..." */}
      <div className="px-6 py-4 border-t border-border-subtle">
        <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-2">
          This equals...
        </p>
        <div className="space-y-1.5">
          {result.equivalences.map((eq, i) => (
            <p key={i} className="text-sm text-text-primary">
              <span className="font-mono font-semibold">
                ≈ {formatNumber(eq.value)}
              </span>{" "}
              <span className="text-text-secondary">
                {eq.unit} {eq.label}
              </span>
            </p>
          ))}
        </div>
      </div>

      {/* Feature Delta */}
      {result.featureDelta && (
        <div className="px-6 py-4 border-t border-border-subtle bg-amber-50/50">
          <p className="text-xs font-medium text-amber-700 uppercase tracking-wider mb-1.5">
            Feature Delta — {result.featureDelta.featureLabel}
          </p>
          <p className="text-sm text-amber-900">
            Adds{" "}
            <span className="font-mono font-semibold">
              +{formatNumber(result.featureDelta.incrementalCO2eKg)} kg CO₂e/yr
            </span>{" "}
            ({result.featureDelta.incrementalCO2ePercent}% more)
          </p>
          {result.featureDelta.behavioralNote && (
            <p className="text-xs text-amber-700 mt-1">
              {result.featureDelta.behavioralNote}
            </p>
          )}
        </div>
      )}

      {/* Mitigations */}
      <div className="px-6 py-4 border-t border-border-subtle">
        <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-2">
          If you still buy it, do this
        </p>
        <ul className="space-y-1.5">
          {result.mitigations.map((m, i) => (
            <li key={i} className="text-sm text-text-secondary flex gap-2">
              <span className="text-planet-500 shrink-0">→</span>
              {m}
            </li>
          ))}
        </ul>
      </div>

      {/* Alternatives */}
      <div className="px-6 py-4 border-t border-border-subtle">
        <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-2">
          Cheaper-for-planet alternatives
        </p>
        <div className="space-y-2">
          {result.alternatives.map((alt, i) => (
            <div
              key={i}
              className="flex items-start justify-between gap-4 text-sm"
            >
              <div>
                <p className="font-medium text-text-primary">{alt.label}</p>
                <p className="text-xs text-text-muted">{alt.description}</p>
              </div>
              <span className="shrink-0 text-xs font-mono font-medium text-planet-500 bg-planet-50 px-2 py-0.5 rounded-full">
                -{alt.savingsPercent}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Assumptions & Confidence */}
      <div className="px-6 py-4 border-t border-border-subtle bg-surface-secondary">
        <details className="group">
          <summary className="text-xs font-medium text-text-muted uppercase tracking-wider cursor-pointer flex items-center gap-1">
            <span>What we assumed</span>
            <svg
              className="w-3 h-3 transition-transform group-open:rotate-180"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </summary>
          <div className="mt-2 space-y-1">
            {result.assumptions.map((a, i) => (
              <p key={i} className="text-xs text-text-muted">
                <span className="text-text-secondary">{a.label}:</span>{" "}
                {a.value}
              </p>
            ))}
          </div>
        </details>
        <div className="mt-3">
          <ConfidenceBadge confidence={result.confidence} />
        </div>
      </div>

      {/* Share */}
      <div className="px-6 py-4 border-t border-border-subtle flex gap-3">
        <ShareButton cardRef={cardRef} score={result.score} categoryName={categoryName} />
      </div>
    </div>
  );
}
