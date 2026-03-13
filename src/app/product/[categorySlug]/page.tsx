"use client";

import { useParams, useSearchParams, useRouter } from "next/navigation";
import { useState, useMemo, useEffect, Suspense } from "react";
import { getCategoryBySlug } from "@/data/categories";
import { baselines, maxReferences } from "@/data/baselines";
import { multipliers } from "@/data/multipliers";
import { mitigations, alternatives, punchlines } from "@/data/content";
import { calculatePlanetCost } from "@/lib/calculator";
import type { UserAttributes, CategorySlug } from "@/lib/types";
import { AttributePicker } from "@/components/product/AttributePicker";
import { PlanetCostCard } from "@/components/product/PlanetCostCard";
import Link from "next/link";

function ProductPageContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const slug = params.categorySlug as string;
  const category = getCategoryBySlug(slug);

  // Initialize attributes from URL params or defaults
  const [attributes, setAttributes] = useState<UserAttributes>(() => {
    const initial: UserAttributes = {};
    if (category) {
      for (const attr of category.attributes) {
        const urlValue = searchParams.get(attr.id);
        initial[attr.id] = urlValue ?? attr.default;
      }
    }
    return initial;
  });

  // Sync attributes to URL
  useEffect(() => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(attributes)) {
      params.set(key, String(value));
    }
    router.replace(`/product/${slug}?${params.toString()}`, { scroll: false });
  }, [attributes, slug, router]);

  // Calculate result
  const result = useMemo(() => {
    if (!category) return null;
    const catSlug = slug as CategorySlug;
    const baseline = baselines[catSlug];
    const maxRef = maxReferences[catSlug];
    const catMultipliers = multipliers.filter((m) => m.categorySlug === catSlug);
    const catMitigations = mitigations[catSlug] || [];
    const catAlternatives = alternatives[catSlug] || [];
    const catPunchlines = punchlines[catSlug] || [];

    if (!baseline || !maxRef) return null;

    return calculatePlanetCost({
      baseline,
      maxReference: maxRef,
      multipliers: catMultipliers,
      userAttributes: attributes,
      mitigations: catMitigations,
      alternatives: catAlternatives,
      punchlines: catPunchlines,
      featureDeltaConfig: category.featureDelta
        ? {
            featureLabel: category.featureDelta.featureLabel,
            attributeId: category.featureDelta.attributeId,
            behavioralNote: category.featureDelta.behavioralNote,
            extraMinutesPerDay: category.featureDelta.extraMinutesPerDay,
          }
        : undefined,
    });
  }, [category, slug, attributes]);

  if (!category) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 text-center">
        <p className="text-text-secondary">Category not found.</p>
        <Link href="/" className="text-planet-500 hover:underline text-sm mt-2 inline-block">
          ← Back to home
        </Link>
      </div>
    );
  }

  const catSlug = slug as CategorySlug;
  const catPunchlines = punchlines[catSlug] || ["Not illegal. Just expensive—for Earth."];
  const punchline = catPunchlines[Math.floor(Date.now() / 60000) % catPunchlines.length];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Back link */}
      <Link
        href="/"
        className="text-xs text-text-muted hover:text-text-secondary transition-colors mb-6 inline-block"
      >
        ← All categories
      </Link>

      {/* Category Header */}
      <div className="mb-8">
        <span className="text-4xl block mb-2">{category.icon}</span>
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
          {category.name}
        </h1>
        <p className="text-sm text-text-secondary mt-1">{category.tagline}</p>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Attribute Picker */}
        <div className="lg:col-span-2">
          <div className="sticky top-20">
            <h2 className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4">
              Configure your product
            </h2>
            <AttributePicker
              attributes={category.attributes}
              values={attributes}
              onChange={setAttributes}
            />
          </div>
        </div>

        {/* Planet Cost Card */}
        <div className="lg:col-span-3">
          {result ? (
            <PlanetCostCard
              result={result}
              categoryName={category.name}
              punchline={punchline}
            />
          ) : (
            <div className="bg-surface-secondary rounded-2xl border border-border-subtle p-8 text-center">
              <p className="text-text-muted text-sm">
                Select your options to see the Planet Cost.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 text-center">
        <p className="text-text-muted text-sm">Loading...</p>
      </div>
    }>
      <ProductPageContent />
    </Suspense>
  );
}
