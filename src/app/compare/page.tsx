"use client";

import { useState, useMemo, Suspense } from "react";
import { categories } from "@/data/categories";
import { baselines, maxReferences } from "@/data/baselines";
import { multipliers } from "@/data/multipliers";
import { mitigations, alternatives, punchlines } from "@/data/content";
import { calculatePlanetCost } from "@/lib/calculator";
import type { UserAttributes, CategorySlug } from "@/lib/types";
import { AttributePicker } from "@/components/product/AttributePicker";
import { ScoreGauge } from "@/components/ui/ScoreGauge";
import { formatNumber } from "@/lib/utils";
import Link from "next/link";

function CompareColumn({
  side,
  selectedSlug,
  onSelectSlug,
}: {
  side: "A" | "B";
  selectedSlug: CategorySlug | null;
  onSelectSlug: (slug: CategorySlug) => void;
}) {
  const category = selectedSlug
    ? categories.find((c) => c.slug === selectedSlug)
    : null;

  const [attributes, setAttributes] = useState<UserAttributes>(() => {
    if (!category) return {};
    const initial: UserAttributes = {};
    for (const attr of category.attributes) {
      initial[attr.id] = attr.default;
    }
    return initial;
  });

  // Reset attributes when category changes
  const handleSelectCategory = (slug: CategorySlug) => {
    onSelectSlug(slug);
    const cat = categories.find((c) => c.slug === slug);
    if (cat) {
      const initial: UserAttributes = {};
      for (const attr of cat.attributes) {
        initial[attr.id] = attr.default;
      }
      setAttributes(initial);
    }
  };

  const result = useMemo(() => {
    if (!category || !selectedSlug) return null;
    const baseline = baselines[selectedSlug];
    const maxRef = maxReferences[selectedSlug];
    if (!baseline || !maxRef) return null;
    const catMultipliers = multipliers.filter(
      (m) => m.categorySlug === selectedSlug
    );
    return calculatePlanetCost({
      baseline,
      maxReference: maxRef,
      multipliers: catMultipliers,
      userAttributes: attributes,
      mitigations: mitigations[selectedSlug] || [],
      alternatives: alternatives[selectedSlug] || [],
      punchlines: punchlines[selectedSlug] || [],
    });
  }, [category, selectedSlug, attributes]);

  return (
    <div className="flex-1">
      <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3">
        Product {side}
      </p>

      {/* Category selector */}
      <select
        value={selectedSlug || ""}
        onChange={(e) => handleSelectCategory(e.target.value as CategorySlug)}
        className="w-full px-3 py-2.5 rounded-xl border border-border-subtle bg-white text-sm mb-4"
      >
        <option value="">Select a category...</option>
        {categories.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.icon} {c.name}
          </option>
        ))}
      </select>

      {category && (
        <div className="space-y-4">
          <AttributePicker
            attributes={category.attributes}
            values={attributes}
            onChange={setAttributes}
          />
          {result && (
            <div className="mt-6 bg-white rounded-2xl border border-border-subtle p-5 text-center">
              <ScoreGauge score={result.score} size={120} />
              <div className="mt-4 space-y-1 text-sm">
                <p>
                  <span className="text-text-muted">CO₂e:</span>{" "}
                  <span className="font-mono font-semibold">
                    {formatNumber(result.co2e.kgPerYear)} kg/yr
                  </span>
                </p>
                <p>
                  <span className="text-text-muted">Lifetime:</span>{" "}
                  <span className="font-mono font-semibold">
                    {formatNumber(result.co2e.kgLifetime)} kg
                  </span>
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function CompareContent() {
  const [slugA, setSlugA] = useState<CategorySlug | null>(null);
  const [slugB, setSlugB] = useState<CategorySlug | null>(null);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <Link
        href="/"
        className="text-xs text-text-muted hover:text-text-secondary transition-colors mb-6 inline-block"
      >
        ← All categories
      </Link>

      <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">
        Compare Products
      </h1>
      <p className="text-sm text-text-secondary mb-8">
        Side-by-side planet cost comparison. Pick two products and see the difference.
      </p>

      {slugA && slugB && slugA !== slugB && (
        <p className="text-xs bg-amber-50 text-amber-700 border border-amber-200 rounded-lg px-3 py-2 mb-6">
          Note: Scores are comparable within the same category but not across
          categories. A phone scoring 60 is not the same as a flight scoring 60.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <CompareColumn side="A" selectedSlug={slugA} onSelectSlug={setSlugA} />
        <CompareColumn side="B" selectedSlug={slugB} onSelectSlug={setSlugB} />
      </div>
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 text-center"><p className="text-text-muted text-sm">Loading...</p></div>}>
      <CompareContent />
    </Suspense>
  );
}
